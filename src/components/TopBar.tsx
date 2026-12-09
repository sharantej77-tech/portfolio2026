import { memo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Grid } from 'lucide-react';
import type { SectionId } from '../data/portfolioData';

interface TopBarProps {
  activeSection: SectionId;
  viewMode: 'portfolio' | 'photowall';
  onNavigateSection: (section: SectionId) => void;
  onToggleViewMode: (mode: 'portfolio' | 'photowall') => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'chambers', label: 'Chambers' },
  { id: 'work', label: 'Work' },
  { id: 'journey', label: 'Journey' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
];

export const TopBar = memo(function TopBar({
  activeSection,
  viewMode,
  onNavigateSection,
  onToggleViewMode,
}: TopBarProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#252E3D] bg-[#080A0F]/95">
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-8 px-5 md:px-12">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => {
            if (viewMode === 'photowall') {
              onToggleViewMode('portfolio');
            } else {
              onNavigateSection('hero');
            }
          }}
          className="font-display text-2xl tracking-tight text-[#F1F0EB] hover:text-[#89A9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          SHARAN TEJ
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = viewMode === 'portfolio' && activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#F1F0EB]'
                    : 'text-[#AAABAE] hover:text-[#F1F0EB]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#315CBB]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="shrink-0">
          {viewMode === 'portfolio' ? (
            <button
              type="button"
              onClick={() => onToggleViewMode('photowall')}
              className="inline-flex items-center gap-2 border border-[#315CBB] bg-[#315CBB] px-4 py-2 text-xs font-semibold tracking-wide text-[#F1F0EB] hover:bg-[#3d6bd1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Grid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Photo Wall</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onToggleViewMode('portfolio')}
              className="inline-flex items-center gap-2 border border-[#89A9FF] bg-[#111C2B] px-4 py-2 text-xs font-semibold tracking-wide text-[#F1F0EB] hover:bg-[#315CBB] hover:border-[#315CBB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Portfolio</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
});
