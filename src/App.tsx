import { memo, useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  type GalleryCategory,
  type SectionId,
} from './data/portfolioData';
import {
  SpatialCanvas,
  type SpatialWarpPulse,
} from './components/SpatialCanvas';
import {
  CameraWarpOverlay,
  type CameraWarpState,
} from './components/CameraWarpOverlay';
import { TopBar } from './components/TopBar';
import { PortfolioSections } from './components/PortfolioSections';
import { PhotoWallView } from './components/PhotoWallView';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';

const TRACKED_SECTIONS: SectionId[] = [
  'hero',
  'chambers',
  'work',
  'journey',
  'gallery',
  'about',
  'contact',
];

const SECTION_WARP_META: Record<
  SectionId,
  { label: string; sublabel: string; order: number }
> = {
  hero: { label: 'SHARAN TEJ', sublabel: '00 · OPENING FRAME', order: 0 },
  chambers: { label: 'WHAT I DO', sublabel: '01 · CREATIVE DIMENSIONS', order: 1 },
  work: { label: 'FEATURED ARCHIVE', sublabel: '02 · SELECTED WORK', order: 2 },
  journey: { label: 'THE JOURNEY', sublabel: '03 · CHRONOLOGY', order: 3 },
  gallery: { label: 'VISUAL STORYTELLING', sublabel: '04 · PHOTOGRAPHY', order: 4 },
  about: { label: 'ABOUT SHARAN', sublabel: '05 · PROFILE', order: 5 },
  contact: { label: 'NEXT CHAPTER', sublabel: '06 · COLLABORATE', order: 6 },
};

// Isolated scroll progress bar so App itself never subscribes to scroll motion values
const ScrollProgressBar = memo(function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const smoothScrollBar = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothScrollBar }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#315CBB] via-[#89A9FF] to-[#F1F0EB] pointer-events-none"
    />
  );
});

export default function App() {
  const [viewMode, setViewMode] = useState<'portfolio' | 'photowall'>('portfolio');
  const [activeSection, setActiveSection] = useState<SectionId>('hero');
  const scrollProgressRef = useRef(0);
  const viewModeRef = useRef(viewMode);
  const activeSectionRef = useRef(activeSection);

  useEffect(() => {
    viewModeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Three.js & DOM Camera Warp Orchestrator
  const warpPulseRef = useRef<SpatialWarpPulse>({
    triggerTime: -10000,
    duration: 640,
    direction: 1,
  });
  const [warpNonce, setWarpNonce] = useState(0);
  const [stageWarpPhase, setStageWarpPhase] = useState<'idle' | 'out' | 'in'>('idle');
  const [stageOriginY, setStageOriginY] = useState<number>(400);
  const [warpOverlay, setWarpOverlay] = useState<CameraWarpState>({
    active: false,
    phase: 'idle',
    label: '',
    sublabel: '',
    id: 0,
  });
  const warpTimersRef = useRef<number[]>([]);
  const warpSeqRef = useRef(0);

  // Shared lightbox state
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const clearWarpTimers = useCallback(() => {
    warpTimersRef.current.forEach((t) => window.clearTimeout(t));
    warpTimersRef.current = [];
  }, []);

  useEffect(() => () => clearWarpTimers(), [clearWarpTimers]);

  const runCameraWarp = useCallback(
    (options: {
      label: string;
      sublabel: string;
      direction: number;
      mode: 'full-stage' | 'era-only';
      onMidpoint: () => void;
    }) => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      clearWarpTimers();

      if (reducedMotion) {
        options.onMidpoint();
        return;
      }

      const seqId = ++warpSeqRef.current;
      const duration = 640;
      const midpointMs = 250;

      // Wake Three.js optical aperture rig for synchronized Z-pullback + FOV warp + iris snap
      warpPulseRef.current = {
        triggerTime: performance.now(),
        duration,
        direction: options.direction,
      };
      setWarpNonce((n) => n + 1);

      if (options.mode === 'full-stage') {
        setStageOriginY(window.scrollY + window.innerHeight * 0.5);
        setStageWarpPhase('out');
      }

      setWarpOverlay({
        active: true,
        phase: 'out',
        label: options.label,
        sublabel: options.sublabel,
        id: seqId,
      });

      const tMid = window.setTimeout(() => {
        options.onMidpoint();

        if (options.mode === 'full-stage') {
          window.requestAnimationFrame(() => {
            setStageOriginY(window.scrollY + window.innerHeight * 0.5);
            setStageWarpPhase('in');
          });
        }

        setWarpOverlay((prev) =>
          prev.id === seqId ? { ...prev, phase: 'in' } : prev
        );
      }, midpointMs);

      const tEnd = window.setTimeout(() => {
        if (options.mode === 'full-stage') {
          setStageWarpPhase('idle');
        }
        setWarpOverlay((prev) =>
          prev.id === seqId ? { ...prev, active: false, phase: 'idle' } : prev
        );
      }, duration);

      warpTimersRef.current = [tMid, tEnd];
    },
    [clearWarpTimers]
  );

  // Zero-reflow scroll progress ref update
  useEffect(() => {
    let cachedMaxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );

    const updateMaxScroll = () => {
      cachedMaxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
    };

    const onScroll = () => {
      scrollProgressRef.current = Math.min(
        Math.max(window.scrollY / cachedMaxScroll, 0),
        1
      );
    };

    updateMaxScroll();
    onScroll();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateMaxScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateMaxScroll);
    };
  }, [viewMode]);

  // Zero-reflow IntersectionObserver for active section spy + Three.js camera waypoints
  useEffect(() => {
    if (viewMode !== 'portfolio' || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (TRACKED_SECTIONS.includes(id)) {
              setActiveSection((prev) => (prev === id ? prev : id));
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode]);

  const handleNavigateSection = useCallback(
    (id: SectionId) => {
      const meta = SECTION_WARP_META[id];
      const currentOrder = SECTION_WARP_META[activeSectionRef.current]?.order ?? 0;
      const direction = meta.order >= currentOrder ? 1 : -1;

      runCameraWarp({
        label: meta.label,
        sublabel: meta.sublabel,
        direction,
        mode: 'full-stage',
        onMidpoint: () => {
          const jumpToTarget = () => {
            setActiveSection(id);
            if (id === 'hero') {
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
              return;
            }
            const target = document.getElementById(id);
            if (target) {
              const top =
                target.getBoundingClientRect().top + window.scrollY - 72;
              window.scrollTo({
                top: Math.max(top, 0),
                behavior: 'instant' as ScrollBehavior,
              });
            }
          };

          if (viewModeRef.current !== 'portfolio') {
            setViewMode('portfolio');
            window.requestAnimationFrame(() => {
              window.requestAnimationFrame(jumpToTarget);
            });
          } else {
            jumpToTarget();
          }
        },
      });
    },
    [runCameraWarp]
  );

  const handleToggleViewMode = useCallback(
    (mode: 'portfolio' | 'photowall') => {
      if (mode === viewModeRef.current) return;
      runCameraWarp({
        label: mode === 'photowall' ? 'PHOTO WALL' : 'PORTFOLIO',
        sublabel:
          mode === 'photowall'
            ? 'ENTERING ENDLESS ARCHIVE'
            : 'RETURNING TO MAIN STAGE',
        direction: mode === 'photowall' ? 1 : -1,
        mode: 'full-stage',
        onMidpoint: () => {
          setViewMode(mode);
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        },
      });
    },
    [runCameraWarp]
  );

  const handleTriggerEraWarp = useCallback(
    (
      label: string,
      sublabel: string,
      direction: number,
      onMidpoint: () => void
    ) => {
      runCameraWarp({
        label,
        sublabel,
        direction,
        mode: 'era-only',
        onMidpoint,
      });
    },
    [runCameraWarp]
  );

  const handleOpenPhotoWall = useCallback(() => {
    handleToggleViewMode('photowall');
  }, [handleToggleViewMode]);

  const handleReturnToPortfolio = useCallback(() => {
    handleToggleViewMode('portfolio');
  }, [handleToggleViewMode]);

  const handleOpenGalleryCategory = useCallback((category: GalleryCategory) => {
    const items: LightboxItem[] = category.photos.map((src, idx) => ({
      src,
      title: `${category.index} / ${category.title} — Frame ${String(idx + 1).padStart(2, '0')}`,
      subtitle: category.description,
    }));
    setLightboxItems(items);
    setLightboxIndex(0);
  }, []);

  const handleOpenPhotoWallLightbox = useCallback(
    (items: LightboxItem[], startIndex: number) => {
      setLightboxItems(items);
      setLightboxIndex(startIndex);
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const stageAnimate =
    stageWarpPhase === 'out'
      ? { scale: 0.84, opacity: 0.14, rotateX: 4 }
      : { scale: 1, opacity: 1, rotateX: 0 };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080A0F] text-[#F1F0EB] overflow-x-clip">
        <ScrollProgressBar />

        {/* Real Three.js 3D Architectural Aperture Backdrop */}
        <SpatialCanvas
          activeSection={activeSection}
          scrollProgressRef={scrollProgressRef}
          warpPulseRef={warpPulseRef}
          warpNonce={warpNonce}
          viewMode={viewMode}
          paused={lightboxIndex !== null}
        />

        {/* Optical Camera Warp Viewfinder HUD */}
        <CameraWarpOverlay warp={warpOverlay} />

        {/* Clean 3-Zone Navigation Header */}
        <TopBar
          activeSection={activeSection}
          viewMode={viewMode}
          onNavigateSection={handleNavigateSection}
          onToggleViewMode={handleToggleViewMode}
        />

        {/* 3D Camera Zoom-Out -> Shift -> Zoom-In Main Stage */}
        <main className="perspective-stage">
          <motion.div
            animate={stageAnimate}
            transition={{
              duration: stageWarpPhase === 'out' ? 0.24 : 0.36,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={
              stageWarpPhase === 'idle'
                ? undefined
                : {
                    transformOrigin: `50% ${stageOriginY}px`,
                    transformPerspective: 1500,
                    willChange: 'transform, opacity',
                  }
            }
          >
            <AnimatePresence mode="wait">
              {viewMode === 'portfolio' ? (
                <motion.div
                  key="portfolio-view"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PortfolioSections
                    onNavigateSection={handleNavigateSection}
                    onOpenGalleryCategory={handleOpenGalleryCategory}
                    onOpenPhotoWall={handleOpenPhotoWall}
                    onTriggerEraWarp={handleTriggerEraWarp}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="photowall-view"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                >
                  <PhotoWallView
                    onOpenLightbox={handleOpenPhotoWallLightbox}
                    onReturnToPortfolio={handleReturnToPortfolio}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </main>

        {/* Shared 3D Lightbox Viewer */}
        <LightboxModal
          items={lightboxItems}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onChangeIndex={setLightboxIndex}
        />
      </div>
    </MotionConfig>
  );
}
