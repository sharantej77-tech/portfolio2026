import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface KineticHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function KineticHeading({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: KineticHeadingProps) {
  const words = text.split(' ');
  const Tag = motion[as];

  return (
    <Tag
      className={`text-balance ${className}`}
      style={{ perspective: 900 }}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.2 }}
    >
      {words.map((word, wIdx) => (
        <motion.span
          key={`${word}-${wIdx}`}
          className="inline-block whitespace-nowrap mr-[0.22em] last:mr-0 origin-bottom"
          variants={{
            hidden: {
              opacity: 0,
              y: 22,
              rotateX: 28,
            },
            visible: {
              opacity: 1,
              y: 0,
              rotateX: 0,
              transition: {
                duration: 0.52,
                delay: delay + Math.min(wIdx * 0.065, 0.3),
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </Tag>
  );
}

interface PerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  onClick?: () => void;
  asButton?: boolean;
  ariaLabel?: string;
}

export function PerspectiveCard({
  children,
  className = '',
  maxTilt = 5.5,
  onClick,
  asButton = false,
  ariaLabel,
}: PerspectiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 280,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 280,
    damping: 26,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1);
    rawX.set(nx - 0.5);
    rawY.set(ny - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const innerContent = (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className={`relative overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );

  if (asButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#89A9FF]"
      >
        {innerContent}
      </button>
    );
  }

  return (
    <div onClick={onClick} className={onClick ? 'cursor-pointer' : undefined}>
      {innerContent}
    </div>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[radial-gradient(ellipse_at_70%_30%,rgba(49,92,187,0.28),transparent_55%),linear-gradient(135deg,#17253B,#090C12_72%)] text-[#AAABAE] p-4 ${className}`}
      >
        <span className="font-mono-tabular text-xs uppercase tracking-widest text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

interface FloatingDepthTitleProps {
  children: React.ReactNode;
  className?: string;
  depth?: number;
  ambient?: 'slow' | 'alt' | 'none';
}

export function FloatingDepthTitle({
  children,
  className = '',
  depth = 14,
  ambient = 'slow',
}: FloatingDepthTitleProps) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(useTransform(rawX, [-0.5, 0.5], [-depth, depth]), {
    stiffness: 160,
    damping: 24,
  });
  const smoothY = useSpring(useTransform(rawY, [-0.5, 0.5], [-depth * 0.65, depth * 0.65]), {
    stiffness: 160,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-3.2, 3.2]), {
    stiffness: 160,
    damping: 24,
  });
  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [2.6, -2.6]), {
    stiffness: 160,
    damping: 24,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5);
    rawY.set((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const ambientClass =
    ambient === 'slow'
      ? 'animate-float-slow'
      : ambient === 'alt'
      ? 'animate-float-alt'
      : '';

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`perspective-stage ${className}`}
    >
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          rotateX,
          rotateY,
          transformPerspective: 1100,
        }}
      >
        <div className={ambientClass}>{children}</div>
      </motion.div>
    </div>
  );
}

interface KineticRibbonProps {
  items: string[];
  direction?: 'left' | 'right';
  variant?: 'dark' | 'cobalt' | 'paper';
}

export function KineticRibbon({
  items,
  direction = 'left',
  variant = 'dark',
}: KineticRibbonProps) {
  const surfaceClass =
    variant === 'cobalt'
      ? 'bg-[#315CBB] border-y border-[#89A9FF]/40 text-[#F1F0EB]'
      : variant === 'paper'
      ? 'bg-[#F1F0EB] border-y border-[#101214]/15 text-[#101214]'
      : 'bg-[#0C121D] border-y border-[#252E3D] text-[#F1F0EB]';

  const separatorColor =
    variant === 'cobalt'
      ? 'text-[#F1F0EB]/65'
      : variant === 'paper'
      ? 'text-[#315CBB]'
      : 'text-[#89A9FF]';

  const renderSequence = (prefix: string) => (
    <div className="flex items-center shrink-0">
      {items.map((item, idx) => (
        <span
          key={`${prefix}-${idx}`}
          className="inline-flex items-center shrink-0"
        >
          <span
            className={`font-display text-2xl md:text-3xl uppercase tracking-tight px-5 ${
              idx % 2 === 1 && variant === 'dark' ? 'text-outline-warm opacity-90' : ''
            }`}
          >
            {item}
          </span>
          <span
            aria-hidden="true"
            className={`font-mono-tabular text-xs select-none ${separatorColor}`}
          >
            ◆
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={`kinetic-ribbon relative z-10 overflow-hidden py-3.5 select-none ${surfaceClass}`}
    >
      <div
        className={`flex w-max ${
          direction === 'left' ? 'kinetic-track-left' : 'kinetic-track-right'
        }`}
      >
        {renderSequence('a')}
        {renderSequence('b')}
      </div>
    </div>
  );
}
