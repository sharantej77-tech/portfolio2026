import { memo, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Maximize2, Minimize2, X } from 'lucide-react';
import { ResilientImage } from './MotionPrimitives';

export interface LightboxItem {
  src: string;
  title: string;
  subtitle: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal = memo(function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const [direction, setDirection] = useState(1);
  const [zoomed, setZoomed] = useState(false);

  const isOpen = activeIndex !== null && items.length > 0;
  const safeIndex = isOpen
    ? ((activeIndex % items.length) + items.length) % items.length
    : 0;
  const activeItem = isOpen ? items[safeIndex] : null;

  const step = (delta: number) => {
    if (!isOpen) return;
    setDirection(delta >= 0 ? 1 : -1);
    setZoomed(false);
    onChangeIndex((safeIndex + delta + items.length) % items.length);
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setDirection(-1);
        setZoomed(false);
        onChangeIndex((safeIndex - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setDirection(1);
        setZoomed(false);
        onChangeIndex((safeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, safeIndex, items.length, onClose, onChangeIndex]);

  // Show a centered window of up to 11 thumbnails for quick scrubbing
  const filmstripWindow = (() => {
    if (!isOpen) return [];
    const maxThumbs = 11;
    if (items.length <= maxThumbs) {
      return items.map((item, idx) => ({ item, idx }));
    }
    const half = Math.floor(maxThumbs / 2);
    const result: { item: LightboxItem; idx: number }[] = [];
    for (let offset = -half; offset <= half; offset++) {
      const idx = (safeIndex + offset + items.length) % items.length;
      result.push({ item: items[idx], idx });
    }
    return result;
  })();

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph Lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#05070B]/96 p-4 md:p-8"
        >
          {/* Top Bar */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 border-b border-[#252E3D] pb-4">
            <div className="min-w-0">
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] truncate">
                {activeItem.title}
              </p>
              <p className="text-xs text-[#AAABAE] truncate mt-0.5">
                {activeItem.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="font-mono-tabular text-xs text-[#F1F0EB] mr-2">
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Reset zoom' : 'Zoom in'}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#252E3D] bg-[#101621] text-[#F1F0EB] hover:border-[#89A9FF] transition-colors cursor-pointer"
              >
                {zoomed ? (
                  <Minimize2 className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#252E3D] bg-[#101621] text-[#F1F0EB] hover:border-[#89A9FF] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Center 3D Perspective Stage */}
          <div
            className="mx-auto my-auto flex w-full max-w-[1440px] flex-1 items-center justify-between gap-3 md:gap-6 py-4 overflow-hidden"
            style={{ perspective: 1300 }}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photograph"
              className="inline-flex h-12 w-10 md:w-12 shrink-0 items-center justify-center border border-[#252E3D] bg-[#101621] text-[#F1F0EB] hover:border-[#89A9FF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex h-full max-h-[68vh] flex-1 items-center justify-center overflow-hidden border border-[#252E3D] bg-[#0B101A]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeItem.src}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction * 64,
                    rotateY: direction * -14,
                    scale: 0.94,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotateY: 0,
                    scale: zoomed ? 1.42 : 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction * -64,
                    rotateY: direction * 14,
                    scale: 0.94,
                  }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setZoomed((z) => !z)}
                  className="flex h-full w-full items-center justify-center p-2 md:p-4 cursor-zoom-in"
                >
                  <ResilientImage
                    src={activeItem.src}
                    alt={activeItem.title}
                    loading="eager"
                    className="max-h-full max-w-full object-contain select-none"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photograph"
              className="inline-flex h-12 w-10 md:w-12 shrink-0 items-center justify-center border border-[#252E3D] bg-[#101621] text-[#F1F0EB] hover:border-[#89A9FF] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Thumbnail Filmstrip Scrubber */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-center gap-2 overflow-x-auto border-t border-[#252E3D] pt-4">
            {filmstripWindow.map(({ item, idx }) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => {
                  setDirection(idx >= safeIndex ? 1 : -1);
                  setZoomed(false);
                  onChangeIndex(idx);
                }}
                aria-label={`Jump to ${item.title}`}
                className={`relative h-12 w-16 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                  idx === safeIndex
                    ? 'border-[#89A9FF] scale-105 opacity-100'
                    : 'border-[#252E3D] opacity-45 hover:opacity-85'
                }`}
              >
                <ResilientImage
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

