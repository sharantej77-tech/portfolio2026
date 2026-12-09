import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  Infinity as InfinityIcon,
  LayoutGrid,
  Layers,
  Shuffle,
} from 'lucide-react';
import { ALL_WALL_PHOTOS, type PhotoWallItem } from '../data/portfolioData';
import { KineticHeading, ResilientImage } from './MotionPrimitives';

interface PhotoWallViewProps {
  onOpenLightbox: (
    items: { src: string; title: string; subtitle: string }[],
    startIndex: number
  ) => void;
  onReturnToPortfolio: () => void;
}

type WallSeriesFilter = 'All' | PhotoWallItem['series'];
type WallLayoutMode = 'spatial' | 'masonry';

interface RandomizedPhoto extends PhotoWallItem {
  randomNumber: string;
}

function seededShuffle<T>(items: T[], seedInput: number): T[] {
  const arr = [...items];
  let seed = Math.abs(seedInput * 9301 + 49297) % 2147483647 || 1337;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const BATCH_SIZE = 24;

export const PhotoWallView = memo(function PhotoWallView({
  onOpenLightbox,
  onReturnToPortfolio,
}: PhotoWallViewProps) {
  const [layoutMode, setLayoutMode] = useState<WallLayoutMode>('masonry');
  const [seriesFilter, setSeriesFilter] = useState<WallSeriesFilter>('All');
  // Start with a fresh random seed on mount so order & numbering are randomized immediately
  const [shuffleSeed, setShuffleSeed] = useState(() =>
    Math.floor(Math.random() * 9000) + 100
  );
  const [deckStep, setDeckStep] = useState(0);
  const [renderedCount, setRenderedCount] = useState(32);
  const loopSentinelRef = useRef<HTMLDivElement>(null);

  // Build shuffled list with randomized unique frame numbers (001..N)
  const randomizedPhotos = useMemo<RandomizedPhoto[]>(() => {
    const base =
      seriesFilter === 'All'
        ? ALL_WALL_PHOTOS
        : ALL_WALL_PHOTOS.filter((p) => p.series === seriesFilter);

    const shuffledItems = seededShuffle(base, shuffleSeed);
    const randomNumbers = seededShuffle(
      Array.from({ length: base.length }, (_, i) =>
        String(i + 1).padStart(3, '0')
      ),
      shuffleSeed + 7919
    );

    return shuffledItems.map((item, idx) => ({
      ...item,
      randomNumber: randomNumbers[idx],
    }));
  }, [seriesFilter, shuffleSeed]);

  const totalArchiveCount = ALL_WALL_PHOTOS.length;
  const activeSetCount = randomizedPhotos.length;

  const safeDeckIndex =
    activeSetCount > 0
      ? ((deckStep % activeSetCount) + activeSetCount) % activeSetCount
      : 0;

  const lightboxPayload = useMemo(
    () =>
      randomizedPhotos.map((p) => ({
        src: p.src,
        title: `Frame #${p.randomNumber}`,
        subtitle: `${p.series} · ${totalArchiveCount} Photos in Sharan Tej's Archive`,
      })),
    [randomizedPhotos, totalArchiveCount]
  );

  // Endless infinite loop observer for Masonry Wall
  useEffect(() => {
    if (layoutMode !== 'masonry' || activeSetCount === 0) return;
    const sentinel = loopSentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRenderedCount((prev) => prev + BATCH_SIZE);
        }
      },
      { rootMargin: '600px 0px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [layoutMode, activeSetCount]);

  // Build infinite looping tiles: once the end of the array is reached, wrap back to the beginning seamlessly
  const endlessMasonryTiles = useMemo(() => {
    if (activeSetCount === 0) return [];
    const result: { photo: RandomizedPhoto; baseIndex: number; loopKey: string }[] = [];
    for (let i = 0; i < renderedCount; i++) {
      const cycle = Math.floor(i / activeSetCount);
      // Slight deterministic offset on subsequent loops so repeats never stack vertically identically
      const offsetIdx = (i + cycle * 11) % activeSetCount;
      const photo = randomizedPhotos[offsetIdx];
      result.push({
        photo,
        baseIndex: offsetIdx,
        loopKey: `${photo.id}-c${cycle}-i${i}`,
      });
    }
    return result;
  }, [randomizedPhotos, activeSetCount, renderedCount]);

  const handleStepDeck = (delta: number) => {
    if (activeSetCount === 0) return;
    setDeckStep((prev) => prev + delta);
  };

  const handleFilterChange = (next: WallSeriesFilter) => {
    setSeriesFilter(next);
    setDeckStep(0);
    setRenderedCount(32);
  };

  const handleShuffle = () => {
    setShuffleSeed((s) => s + 137);
    setDeckStep(0);
    setRenderedCount(32);
  };

  // Compute the 5 cards visible in the endless 3D Spatial Deck (-2, -1, 0, +1, +2)
  const deckSlots = [-2, -1, 0, 1, 2].map((offset) => {
    const idx =
      activeSetCount > 0
        ? (safeDeckIndex + offset + activeSetCount) % activeSetCount
        : 0;
    return {
      offset,
      index: idx,
      photo: randomizedPhotos[idx],
    };
  });

  const seriesTabs: WallSeriesFilter[] = [
    'All',
    'Early Archive',
    'Field & Events',
    'Recent Frames',
  ];

  return (
    <div className="relative z-10 min-h-screen pt-24 pb-20 px-5 md:px-12 bg-[#080A0F]/86">
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row with Explicit Photo Count & Endless Loop Indicator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#252E3D] pb-8 mb-10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-3 flex flex-wrap items-center gap-2">
              <span>{totalArchiveCount} Curated Photographs</span>
              <span aria-hidden="true">·</span>
              <span>
                Showing {activeSetCount} in {seriesFilter}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#F1F0EB]">
                <InfinityIcon className="h-3.5 w-3.5 text-[#89A9FF]" aria-hidden="true" />
                Endless Loop
              </span>
            </p>
            <KineticHeading
              as="h1"
              text="THE PHOTO WALL"
              immediate
              className="font-display text-[clamp(3rem,8vw,6.25rem)] leading-[0.92] text-[#F1F0EB] uppercase"
            />
            <p className="mt-4 max-w-xl text-sm md:text-base text-[#AAABAE] leading-relaxed">
              {totalArchiveCount} frames of wildlife, live hackathons, portraits, travel, and behind-the-scenes moments — randomized and seamlessly looping so you can scroll or orbit without ever hitting an end.
            </p>
          </div>

          {/* Interactive Controls */}
          <div className="flex flex-col items-start lg:items-end gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div
                role="group"
                aria-label="Gallery view mode"
                className="inline-flex border border-[#252E3D] bg-[#101214] p-1"
              >
                <button
                  type="button"
                  onClick={() => setLayoutMode('masonry')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    layoutMode === 'masonry'
                      ? 'bg-[#315CBB] text-[#F1F0EB]'
                      : 'text-[#AAABAE] hover:text-[#F1F0EB]'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Endless Masonry</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('spatial')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    layoutMode === 'spatial'
                      ? 'bg-[#315CBB] text-[#F1F0EB]'
                      : 'text-[#AAABAE] hover:text-[#F1F0EB]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>3D Spatial Loop</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 border border-[#252E3D] bg-[#101214] px-3.5 py-2 text-xs font-medium text-[#F1F0EB] hover:border-[#89A9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Shuffle className="h-3.5 w-3.5 text-[#89A9FF]" aria-hidden="true" />
                <span>Re-Randomize</span>
              </button>
            </div>

            <div
              role="group"
              aria-label="Filter photo series"
              className="flex flex-wrap items-center gap-1 border border-[#252E3D] bg-[#101214] p-1"
            >
              {seriesTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => handleFilterChange(tab)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    seriesFilter === tab
                      ? 'bg-[#1D2B44] text-[#F1F0EB]'
                      : 'text-[#AAABAE] hover:text-[#F1F0EB]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mode View Switch */}
        <AnimatePresence mode="wait">
          {layoutMode === 'spatial' ? (
            <motion.section
              key="spatial-deck"
              aria-label="3D Spatial Photo Loop"
              initial={{ opacity: 0, scale: 0.94, rotateX: 5 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1400 }}
              className="flex flex-col items-center"
            >
              <div
                className="relative flex h-[440px] sm:h-[520px] md:h-[580px] w-full items-center justify-center overflow-hidden"
                style={{ perspective: 1300 }}
              >
                {deckSlots.map(({ offset, index, photo }) => {
                  if (!photo) return null;
                  const isCenter = offset === 0;
                  const absOffset = Math.abs(offset);
                  const translateX = offset * 290;
                  const translateZ = -absOffset * 170;
                  const rotateY = offset * -24;
                  const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.68;
                  const opacity = isCenter ? 1 : absOffset === 1 ? 0.65 : 0.28;
                  const zIndex = 30 - absOffset * 10;

                  return (
                    <motion.div
                      key={`${photo.id}-${offset}`}
                      initial={false}
                      animate={{
                        x: translateX,
                        z: translateZ,
                        rotateY,
                        scale,
                        opacity,
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 28,
                      }}
                      style={{
                        zIndex,
                        transformStyle: 'preserve-3d',
                      }}
                      onClick={() => {
                        if (isCenter) {
                          onOpenLightbox(lightboxPayload, index);
                        } else {
                          handleStepDeck(offset);
                        }
                      }}
                      className={`absolute w-[280px] sm:w-[400px] md:w-[500px] aspect-[4/3] border bg-[#101621] overflow-hidden cursor-pointer select-none shadow-2xl ${
                        isCenter
                          ? 'border-[#89A9FF]'
                          : 'border-[#252E3D] hover:border-[#89A9FF]/60'
                      }`}
                    >
                      <ResilientImage
                        src={photo.src}
                        alt={`Photograph #${photo.randomNumber}`}
                        loading={isCenter ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/85 via-transparent to-transparent" />

                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono-tabular text-xs">
                        <span className="text-[#F1F0EB]">
                          #{photo.randomNumber} · {photo.series}
                        </span>
                        {isCenter && (
                          <span className="inline-flex items-center gap-1 text-[#89A9FF]">
                            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Inspect</span>
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Endless Loop Deck Controls */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-6 w-full max-w-3xl border border-[#252E3D] bg-[#101621] px-5 py-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleStepDeck(-1)}
                    aria-label="Previous photo in endless loop"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#252E3D] bg-[#080A0F] text-[#F1F0EB] hover:border-[#89A9FF] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepDeck(1)}
                    aria-label="Next photo in endless loop"
                    className="inline-flex h-10 w-10 items-center justify-center border border-[#315CBB] bg-[#315CBB] text-[#F1F0EB] hover:bg-[#3d6bd1] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <span className="font-mono-tabular text-xs text-[#AAABAE] ml-2">
                    Frame #{randomizedPhotos[safeDeckIndex]?.randomNumber ?? '001'} ·{' '}
                    {activeSetCount} Total (Endless Loop)
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLightbox(lightboxPayload, safeDeckIndex)}
                  className="inline-flex items-center gap-2 border border-[#252E3D] px-4 py-2 text-xs font-mono-tabular uppercase text-[#F1F0EB] hover:border-[#89A9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Expand className="h-3.5 w-3.5 text-[#89A9FF]" aria-hidden="true" />
                  <span>Fullscreen</span>
                </button>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="masonry-wall"
              aria-label="Endless Masonry Photo Wall"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                {endlessMasonryTiles.map(({ photo, baseIndex, loopKey }) => (
                  <figure
                    key={loopKey}
                    className="break-inside-avoid border border-[#252E3D] bg-[#101621] overflow-hidden group hover:border-[#89A9FF] transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(lightboxPayload, baseIndex)}
                      aria-label={`View photograph #${photo.randomNumber}`}
                      className="block w-full overflow-hidden cursor-zoom-in"
                    >
                      <ResilientImage
                        src={photo.src}
                        alt={`Photograph #${photo.randomNumber} from Sharan Tej archive`}
                        className="block w-full h-auto transition-transform duration-500 group-hover:scale-104"
                      />
                    </button>
                    <figcaption className="flex items-center justify-between px-3 py-2.5 font-mono-tabular text-[11px] text-[#AAABAE]">
                      <span>#{photo.randomNumber}</span>
                      <span className="text-[#89A9FF] group-hover:text-[#F1F0EB] transition-colors">
                        Inspect ↗
                      </span>
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Infinite Loop Sentinel: automatically appends the next looping batch as you scroll */}
              <div
                ref={loopSentinelRef}
                className="mt-10 flex items-center justify-center border border-[#252E3D] bg-[#101621]/70 py-5 px-6 font-mono-tabular text-xs text-[#AAABAE]"
              >
                <span className="inline-flex items-center gap-2">
                  <InfinityIcon className="h-4 w-4 text-[#89A9FF]" aria-hidden="true" />
                  <span>
                    Endless Loop Active · {activeSetCount} Unique Photographs Cycling Seamlessly
                  </span>
                </span>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Bottom Return Strip */}
        <div className="mt-12 flex items-center justify-between border-t border-[#252E3D] pt-6 font-mono-tabular text-xs text-[#AAABAE]">
          <span>Sharan Tej · {totalArchiveCount} Photographs · Endless Archive</span>
          <button
            type="button"
            onClick={onReturnToPortfolio}
            className="inline-flex items-center gap-1.5 text-[#F1F0EB] hover:text-[#89A9FF] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
});
