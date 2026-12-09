import { memo } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export interface CameraWarpState {
  active: boolean;
  phase: 'idle' | 'out' | 'in';
  label: string;
  sublabel: string;
  id: number;
}

interface CameraWarpOverlayProps {
  warp: CameraWarpState;
}

export const CameraWarpOverlay = memo(function CameraWarpOverlay({
  warp,
}: CameraWarpOverlayProps) {
  return (
    <AnimatePresence>
      {warp.active && (
        <motion.div
          key={warp.id}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Radial dark vignette pulse (pure CSS gradient, zero backdrop-filter) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: warp.phase === 'out' ? 0.72 : 0.12 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,10,15,0.28)_0%,rgba(8,10,15,0.92)_74%)]"
          />

          {/* Optical camera viewfinder frame contracting on zoom-out, expanding on zoom-in */}
          <motion.div
            initial={{ scale: 1.18, opacity: 0 }}
            animate={
              warp.phase === 'out'
                ? { scale: 0.86, opacity: 1 }
                : { scale: 1.14, opacity: 0 }
            }
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[min(78vw,620px)] h-[min(46vh,320px)] flex flex-col items-center justify-center"
          >
            {/* Four optical corner brackets */}
            <span className="absolute top-0 left-0 h-7 w-7 border-t-2 border-l-2 border-[#89A9FF]" />
            <span className="absolute top-0 right-0 h-7 w-7 border-t-2 border-r-2 border-[#89A9FF]" />
            <span className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-[#89A9FF]" />
            <span className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-[#89A9FF]" />

            {/* Center hairline crosshair */}
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[1px] w-8 bg-[#315CBB]/70" />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1px] h-8 bg-[#315CBB]/70" />

            {/* Crisp chapter / time-shift destination stamp */}
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.04 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 text-center px-6 py-3 bg-[#080A0F]/92 border border-[#252E3D]"
            >
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#89A9FF] mb-1">
                {warp.sublabel}
              </p>
              <p className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F1F0EB] leading-none">
                {warp.label}
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
