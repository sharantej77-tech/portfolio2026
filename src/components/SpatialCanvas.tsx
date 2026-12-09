import { memo, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { SectionId } from '../data/portfolioData';

export interface SpatialWarpPulse {
  triggerTime: number;
  duration: number;
  direction: number;
}

interface SpatialCanvasProps {
  activeSection: SectionId | 'photowall';
  scrollProgressRef: React.MutableRefObject<number>;
  warpPulseRef: React.MutableRefObject<SpatialWarpPulse>;
  warpNonce: number;
  viewMode: 'portfolio' | 'photowall';
  paused?: boolean;
}

// Module-scope scratch helpers (zero per-frame GC allocations)
const _dummy = new THREE.Object3D();
const _targetCamPos = new THREE.Vector3();
const _targetLookAt = new THREE.Vector3();
const _currentLookAt = new THREE.Vector3(0, 0, 0);
const _targetBg = new THREE.Color('#080A0F');
const _currentBg = new THREE.Color('#080A0F');

interface CameraWaypoint {
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  aperture: number;
  ringTiltX: number;
  ringTiltY: number;
  rigX: number;
  bgHex: string;
}

// Pronounced 3D zoom-in / zoom-out and left / right orbital choreography per chapter
const SECTION_WAYPOINTS: Record<SectionId | 'photowall', CameraWaypoint> = {
  hero: {
    camX: 0.6,
    camY: 0.1,
    camZ: 8.2,
    lookX: -0.6,
    lookY: 0,
    aperture: 0.42,
    ringTiltX: 0.22,
    ringTiltY: -0.38,
    rigX: 2.5,
    bgHex: '#080A0F',
  },
  chambers: {
    camX: -1.6,
    camY: 0.55,
    camZ: 6.4, // Zoom in & sweep left
    lookX: 0.3,
    lookY: -0.1,
    aperture: 0.76,
    ringTiltX: 0.52,
    ringTiltY: 0.48,
    rigX: -2.1,
    bgHex: '#090D16',
  },
  work: {
    camX: 1.8,
    camY: -0.4,
    camZ: 9.2, // Zoom out & sweep right
    lookX: -0.25,
    lookY: 0.08,
    aperture: 0.48,
    ringTiltX: -0.34,
    ringTiltY: -0.58,
    rigX: 2.2,
    bgHex: '#080A0F',
  },
  journey: {
    camX: 0.0,
    camY: 1.35,
    camZ: 6.2, // Dramatic push-in center
    lookX: 0,
    lookY: 0,
    aperture: 0.86,
    ringTiltX: 0.78,
    ringTiltY: 0.15,
    rigX: 0.0,
    bgHex: '#0C1422',
  },
  gallery: {
    camX: -1.4,
    camY: -0.25,
    camZ: 7.1, // Sweep left, aperture wide open
    lookX: 0.2,
    lookY: 0,
    aperture: 0.96,
    ringTiltX: 0.18,
    ringTiltY: -0.22,
    rigX: -1.8,
    bgHex: '#080A0F',
  },
  about: {
    camX: 1.1,
    camY: 0.3,
    camZ: 10.6, // Pull far back
    lookX: 0,
    lookY: 0,
    aperture: 0.32,
    ringTiltX: -0.2,
    ringTiltY: 0.5,
    rigX: 2.4,
    bgHex: '#0C1018',
  },
  contact: {
    camX: 0,
    camY: 0,
    camZ: 5.9, // Close intimate zoom-in
    lookX: 0,
    lookY: 0,
    aperture: 0.24,
    ringTiltX: 0.06,
    ringTiltY: 0.0,
    rigX: 0,
    bgHex: '#07090E',
  },
  photowall: {
    camX: 0,
    camY: 0.45,
    camZ: 10.4,
    lookX: 0,
    lookY: 0,
    aperture: 1.0,
    ringTiltX: 0.34,
    ringTiltY: 0.24,
    rigX: 0,
    bgHex: '#070A10',
  },
};

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const SpatialCanvas = memo(function SpatialCanvas({
  activeSection,
  scrollProgressRef,
  warpPulseRef,
  warpNonce,
  viewMode,
  paused = false,
}: SpatialCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeSectionRef = useRef<SectionId | 'photowall'>(activeSection);
  const pausedRef = useRef(paused);
  const pointerRef = useRef({ x: 0, y: 0 });
  const lastActivityRef = useRef(performance.now());
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    activeSectionRef.current = viewMode === 'photowall' ? 'photowall' : activeSection;
    lastActivityRef.current = performance.now();
  }, [activeSection, viewMode]);

  useEffect(() => {
    if (warpNonce > 0) {
      lastActivityRef.current = performance.now();
    }
  }, [warpNonce]);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) {
      lastActivityRef.current = performance.now();
    }
  }, [paused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isSoftwareGl = detectSoftwareGl();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: false,
        powerPreference: 'high-performance',
        precision: 'mediump',
        stencil: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    // Cap DPR at 1.15 on GPUs (1.0 on software GL) so backdrop never starves browser scroll compositing
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.15)
    );
    renderer.setSize(
      container.clientWidth || window.innerWidth,
      container.clientHeight || window.innerHeight
    );

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = _currentBg.clone();
    scene.fog = new THREE.FogExp2(0x080a0f, 0.042);

    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || window.innerWidth) /
        Math.max(container.clientHeight || window.innerHeight, 1),
      0.1,
      65
    );
    camera.position.set(0.6, 0.1, 8.2);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0x89a9ff, 0x0b1220, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e2, 2.0);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x315cbb, 2.2);
    rimLight.position.set(-7, -3, -4);
    scene.add(rimLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const brushedTitaniumMat = new THREE.MeshStandardMaterial({
      color: 0x1b2333,
      metalness: 0.9,
      roughness: 0.24,
    });
    const cobaltMetalMat = new THREE.MeshStandardMaterial({
      color: 0x315cbb,
      metalness: 0.88,
      roughness: 0.18,
      emissive: 0x142854,
      emissiveIntensity: 0.45,
    });
    const matteGraphiteMat = new THREE.MeshStandardMaterial({
      color: 0x121722,
      metalness: 0.35,
      roughness: 0.62,
    });
    const luminousTickMat = new THREE.MeshLambertMaterial({
      color: 0x89a9ff,
      emissive: 0x315cbb,
      emissiveIntensity: 0.65,
    });
    const warmAccentMat = new THREE.MeshLambertMaterial({
      color: 0xf1f0eb,
    });
    materials.push(
      brushedTitaniumMat,
      cobaltMetalMat,
      matteGraphiteMat,
      luminousTickMat,
      warmAccentMat
    );

    // =========================================================================
    // COMPOSITE 3D ARCHITECTURAL OPTICAL APERTURE RIG (Ultra-Light Geometry)
    // =========================================================================
    const rigRoot = new THREE.Group();
    rigRoot.position.set(2.5, 0, -0.8);
    scene.add(rigRoot);

    const outerRingGeo = new THREE.TorusGeometry(3.2, 0.065, 12, 48);
    geometries.push(outerRingGeo);
    const outerRing = new THREE.Mesh(outerRingGeo, brushedTitaniumMat);
    rigRoot.add(outerRing);

    const collarGeo = new THREE.TorusGeometry(2.92, 0.12, 10, 44);
    geometries.push(collarGeo);
    const collarMesh = new THREE.Mesh(collarGeo, matteGraphiteMat);
    collarMesh.position.z = -0.18;
    rigRoot.add(collarMesh);

    const vernierGroup = new THREE.Group();
    rigRoot.add(vernierGroup);

    const cobaltRingGeo = new THREE.TorusGeometry(2.45, 0.036, 10, 48);
    geometries.push(cobaltRingGeo);
    const cobaltRing = new THREE.Mesh(cobaltRingGeo, cobaltMetalMat);
    cobaltRing.position.z = 0.16;
    vernierGroup.add(cobaltRing);

    const tickGeo = new THREE.BoxGeometry(0.024, 0.16, 0.025);
    geometries.push(tickGeo);
    const tickCount = 32;
    const ticksInstanced = new THREE.InstancedMesh(
      tickGeo,
      luminousTickMat,
      tickCount
    );
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 4 === 0;
      const radius = 2.66;
      _dummy.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        0.18
      );
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      _dummy.scale.set(isMajor ? 1.5 : 0.8, isMajor ? 1.45 : 0.72, 1);
      _dummy.updateMatrix();
      ticksInstanced.setMatrixAt(i, _dummy.matrix);
    }
    ticksInstanced.instanceMatrix.needsUpdate = true;
    ticksInstanced.computeBoundingSphere();
    vernierGroup.add(ticksInstanced);

    // 9-blade camera aperture iris (low-poly crisp extrude, zero bevel bloat)
    const irisGroup = new THREE.Group();
    irisGroup.position.z = 0.04;
    rigRoot.add(irisGroup);

    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0, 0);
    bladeShape.lineTo(1.25, 0.12);
    bladeShape.lineTo(1.48, 0.56);
    bladeShape.lineTo(0.42, 0.62);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.032,
      bevelEnabled: false,
      curveSegments: 2,
    });
    geometries.push(bladeGeo);

    const bladePivots: THREE.Group[] = [];
    const bladeCount = 9;
    for (let i = 0; i < bladeCount; i++) {
      const angle = (i / bladeCount) * Math.PI * 2;
      const pivot = new THREE.Group();
      const pivotRadius = 2.18;
      pivot.position.set(
        Math.cos(angle) * pivotRadius,
        Math.sin(angle) * pivotRadius,
        (i % 2) * 0.018
      );
      pivot.rotation.z = angle + Math.PI * 0.72;
      const bladeMesh = new THREE.Mesh(
        bladeGeo,
        i % 3 === 0 ? brushedTitaniumMat : matteGraphiteMat
      );
      pivot.add(bladeMesh);
      irisGroup.add(pivot);
      bladePivots.push(pivot);
    }

    // Viewfinder Corner Framing Brackets
    const bracketsGroup = new THREE.Group();
    bracketsGroup.position.z = 0.45;
    rigRoot.add(bracketsGroup);

    const armGeo = new THREE.BoxGeometry(0.55, 0.032, 0.032);
    geometries.push(armGeo);
    const cornerOffsets = [
      { x: -2.2, y: 1.55, sx: 1, sy: -1 },
      { x: 2.2, y: 1.55, sx: -1, sy: -1 },
      { x: -2.2, y: -1.55, sx: 1, sy: 1 },
      { x: 2.2, y: -1.55, sx: -1, sy: 1 },
    ];
    for (const c of cornerOffsets) {
      const corner = new THREE.Group();
      corner.position.set(c.x, c.y, 0);
      const hBar = new THREE.Mesh(armGeo, warmAccentMat);
      hBar.position.x = c.sx * 0.275;
      const vBar = new THREE.Mesh(armGeo, warmAccentMat);
      vBar.rotation.z = Math.PI / 2;
      vBar.position.y = c.sy * 0.275;
      corner.add(hBar, vBar);
      bracketsGroup.add(corner);
    }

    const orbitalGeo = new THREE.TorusGeometry(4.05, 0.016, 8, 56, Math.PI * 1.45);
    geometries.push(orbitalGeo);
    const orbitalArc = new THREE.Mesh(orbitalGeo, luminousTickMat);
    orbitalArc.rotation.x = Math.PI * 0.34;
    rigRoot.add(orbitalArc);

    const floorGrid = new THREE.GridHelper(32, 20, 0x263a64, 0x131b2b);
    floorGrid.position.set(0, -4.6, -4);
    const gridMat = floorGrid.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.22;
    scene.add(floorGrid);

    const moteGeo = new THREE.OctahedronGeometry(0.036, 0);
    geometries.push(moteGeo);
    const moteMat = new THREE.MeshLambertMaterial({
      color: 0x89a9ff,
      emissive: 0x315cbb,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.58,
    });
    materials.push(moteMat);

    const moteCount = 42;
    const motesInstanced = new THREE.InstancedMesh(moteGeo, moteMat, moteCount);
    for (let i = 0; i < moteCount; i++) {
      const angle = i * 2.39996;
      const radius = 3.6 + (i % 12) * 0.78;
      const x = Math.cos(angle) * radius;
      const y = (((i * 37) % 100) / 100) * 10 - 5;
      const z = -10 + (((i * 53) % 100) / 100) * 12;
      const scale = 0.6 + ((i * 19) % 8) * 0.1;
      _dummy.position.set(x, y, z);
      _dummy.scale.setScalar(scale);
      _dummy.rotation.set(i * 0.4, i * 0.7, 0);
      _dummy.updateMatrix();
      motesInstanced.setMatrixAt(i, _dummy.matrix);
    }
    motesInstanced.instanceMatrix.needsUpdate = true;
    motesInstanced.computeBoundingSphere();
    scene.add(motesInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let cachedWinW = Math.max(window.innerWidth, 1);
    let cachedWinH = Math.max(window.innerHeight, 1);

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / cachedWinW) * 2 - 1;
      pointerRef.current.y = -((e.clientY / cachedWinH) * 2 - 1);
      lastActivityRef.current = performance.now();
    };

    const handleScrollWake = () => {
      lastActivityRef.current = performance.now();
    };

    const handleResize = () => {
      cachedWinW = Math.max(window.innerWidth, 1);
      cachedWinH = Math.max(window.innerHeight, 1);
      const w = container.clientWidth || cachedWinW;
      const h = Math.max(container.clientHeight || cachedWinH, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      lastActivityRef.current = performance.now();
    };

    let contextLost = false;
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const handleContextRestored = () => {
      contextLost = false;
      lastActivityRef.current = performance.now();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScrollWake, { passive: true });
    window.addEventListener('resize', handleResize);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    let currentAperture = 0.42;
    let frameId = 0;
    let disposed = false;
    let lastDrawTime = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    let currentFov = 42;
    let warpSpinAccum = 0;

    const updateScene = (dt: number, elapsed: number, now: number) => {
      const wp = SECTION_WAYPOINTS[activeSectionRef.current] ?? SECTION_WAYPOINTS.hero;
      const scrollP = scrollProgressRef.current;
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;

      // Compute active Camera Warp zoom-out -> shift -> zoom-in envelope
      const warp = warpPulseRef.current;
      const warpU = (now - warp.triggerTime) / Math.max(warp.duration, 1);
      const isWarping = warpU >= 0 && warpU <= 1;
      const warpBell = isWarping ? Math.sin(warpU * Math.PI) : 0;
      const warpSnap = isWarping ? Math.pow(warpBell, 1.35) : 0;
      if (isWarping) {
        lastActivityRef.current = now;
        warpSpinAccum += dt * warp.direction * warpBell * 6.5;
      }

      const dampSpeed = isWarping ? 9.5 : 3.8;
      const zPullback = warpSnap * 8.6;

      _targetCamPos.set(
        wp.camX + px * 0.48 + warp.direction * warpSnap * 1.1,
        wp.camY + py * 0.32,
        wp.camZ + zPullback
      );
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, dampSpeed, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, dampSpeed, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, dampSpeed, dt);

      const targetFov = 42 + warpSnap * 22;
      currentFov = THREE.MathUtils.damp(currentFov, targetFov, 10.5, dt);
      if (Math.abs(camera.fov - currentFov) > 0.03) {
        camera.fov = currentFov;
        camera.updateProjectionMatrix();
      }

      _targetLookAt.set(wp.lookX + px * 0.2, wp.lookY + py * 0.16, 0);
      _currentLookAt.x = THREE.MathUtils.damp(_currentLookAt.x, _targetLookAt.x, dampSpeed, dt);
      _currentLookAt.y = THREE.MathUtils.damp(_currentLookAt.y, _targetLookAt.y, dampSpeed, dt);
      camera.lookAt(_currentLookAt);
      if (warpSnap > 0.002) {
        camera.rotation.z += warp.direction * warpSnap * 0.075;
      }

      rigRoot.position.x = THREE.MathUtils.damp(
        rigRoot.position.x,
        THREE.MathUtils.lerp(wp.rigX, 0, warpSnap * 0.85),
        isWarping ? 7.5 : 3.0,
        dt
      );
      rigRoot.position.y = THREE.MathUtils.damp(
        rigRoot.position.y,
        Math.sin(elapsed * 0.45) * 0.14,
        2.5,
        dt
      );
      rigRoot.rotation.x = THREE.MathUtils.damp(
        rigRoot.rotation.x,
        wp.ringTiltX - py * 0.14 + warpSnap * 0.28,
        3.6,
        dt
      );
      rigRoot.rotation.y = THREE.MathUtils.damp(
        rigRoot.rotation.y,
        wp.ringTiltY + px * 0.2 + scrollP * 1.4 + warp.direction * warpSnap * 0.85,
        3.6,
        dt
      );

      vernierGroup.rotation.z = -scrollP * Math.PI * 1.6 - elapsed * 0.08 - warpSpinAccum;
      orbitalArc.rotation.z = elapsed * 0.14 + scrollP * 2.2 + warpSpinAccum * 1.35;
      orbitalArc.rotation.y = Math.sin(elapsed * 0.22) * 0.32;

      // Snap the 9-blade iris closed at peak zoom-out, then open into the destination chapter
      const targetAperture = THREE.MathUtils.lerp(wp.aperture, 0.04, warpSnap);
      currentAperture = THREE.MathUtils.damp(
        currentAperture,
        targetAperture,
        isWarping ? 12.0 : 3.4,
        dt
      );
      const bladeSwing = THREE.MathUtils.lerp(0.14, 0.74, currentAperture);
      for (let i = 0; i < bladeCount; i++) {
        const baseAngle = (i / bladeCount) * Math.PI * 2;
        bladePivots[i].rotation.z = baseAngle + Math.PI * 0.48 + bladeSwing;
      }

      const bracketScale = THREE.MathUtils.lerp(0.84, 1.14, currentAperture);
      bracketsGroup.scale.setScalar(bracketScale);
      bracketsGroup.rotation.z = Math.sin(elapsed * 0.25) * 0.03 + warp.direction * warpSnap * 0.18;

      motesInstanced.rotation.y = elapsed * 0.032 + scrollP * 0.55 + warpSpinAccum * 0.25;
      motesInstanced.position.y = Math.sin(elapsed * 0.25) * 0.32;

      _targetBg.set(wp.bgHex);
      _currentBg.lerp(_targetBg, Math.min(dt * 3.2, 1));
      scene.background = _currentBg;
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.copy(_currentBg);
      }
    };

    const tick = (now = performance.now()) => {
      if (disposed) return;

      const isActive = now - lastActivityRef.current < 1600;
      // Full smoothness while interacting/transitioning; calm ~28fps idle drift to keep GPU cool
      const minIntervalMs = isActive ? 16 : 36;
      const shouldRender =
        !contextLost &&
        !document.hidden &&
        !pausedRef.current &&
        (isSoftwareGl || now - lastDrawTime >= minIntervalMs);

      if (shouldRender) {
        lastDrawTime = now;
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        updateScene(dt, elapsed, now);
        renderer.render(scene, camera);
      } else if (pausedRef.current || document.hidden) {
        clock.getDelta();
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      updateScene(0.016, 0, performance.now());
      renderer.render(scene, camera);
    } else {
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScrollWake);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      floorGrid.geometry.dispose();
      gridMat.dispose();
      envTarget.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [scrollProgressRef, warpPulseRef]);

  if (webglFailed) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_72%_35%,rgba(49,92,187,0.22),transparent_52%),linear-gradient(145deg,#080A0F_20%,#111C2B_100%)]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    />
  );
});
