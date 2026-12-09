import { memo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Expand,
  X,
} from 'lucide-react';
import {
  ABOUT_DATA,
  ALL_WALL_PHOTOS,
  CASE_STUDIES,
  CHAMBERS,
  CONTACT_DATA,
  GALLERY_CATEGORIES,
  HERO_DATA,
  KINETIC_RIBBONS,
  MILESTONES,
  type CaseStudy,
  type GalleryCategory,
  type SectionId,
} from '../data/portfolioData';
import {
  FloatingDepthTitle,
  KineticHeading,
  KineticRibbon,
  PerspectiveCard,
  ResilientImage,
} from './MotionPrimitives';

interface PortfolioSectionsProps {
  onNavigateSection: (id: SectionId) => void;
  onOpenGalleryCategory: (category: GalleryCategory) => void;
  onOpenPhotoWall: () => void;
  onTriggerEraWarp: (
    label: string,
    sublabel: string,
    direction: number,
    onMidpoint: () => void
  ) => void;
}

export const PortfolioSections = memo(function PortfolioSections({
  onNavigateSection,
  onOpenGalleryCategory,
  onOpenPhotoWall,
  onTriggerEraWarp,
}: PortfolioSectionsProps) {
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  return (
    <div className="relative z-10 overflow-x-clip">
      <HeroSection
        onExploreChambers={() => onNavigateSection('chambers')}
        onOpenPhotoWall={onOpenPhotoWall}
      />
      <KineticRibbon
        items={KINETIC_RIBBONS.disciplines}
        direction="left"
        variant="dark"
      />
      <ChambersSection
        onContact={() => onNavigateSection('contact')}
        onOpenPhotoWall={onOpenPhotoWall}
      />
      <WorkSection onSelectCaseStudy={setSelectedCaseStudy} />
      <KineticRibbon
        items={KINETIC_RIBBONS.craft}
        direction="right"
        variant="cobalt"
      />
      <JourneySection onTriggerEraWarp={onTriggerEraWarp} />
      <GalleryPreviewSection
        onOpenCategory={onOpenGalleryCategory}
        onOpenPhotoWall={onOpenPhotoWall}
      />
      <KineticRibbon
        items={KINETIC_RIBBONS.disciplines}
        direction="left"
        variant="paper"
      />
      <AboutSection />
      <ContactFooter onBackToTop={() => onNavigateSection('hero')} />

      <CaseStudyModal
        study={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
        onSelectStudy={setSelectedCaseStudy}
      />
    </div>
  );
});

/* ============================================================================
   01. HERO — 3D ZOOM-OUT ARRIVAL OVER LIVE THREE.JS APERTURE RIG
   ============================================================================ */
function HeroSection({
  onExploreChambers,
  onOpenPhotoWall,
}: {
  onExploreChambers: () => void;
  onOpenPhotoWall: () => void;
}) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden border-b border-[#252E3D] pt-24 pb-10 px-5 md:px-12"
    >
      {/* 3D Zoom-out atmospheric hero backdrop */}
      <motion.div
        initial={{ scale: 1.09, opacity: 0.35 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        aria-hidden="true"
      >
        <ResilientImage
          src={HERO_DATA.heroPhoto}
          alt="Sunrise over mountain ridge"
          loading="eager"
          className="h-full w-full object-cover object-center opacity-48"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080A0F]/95 via-[#080A0F]/70 to-[#080A0F]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F] via-transparent to-[#080A0F]/60" />
      </motion.div>

      {/* Hairline viewfinder corner registration ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto flex w-full max-w-[1440px] items-center justify-between pt-2 text-[#777D86]"
      >
        <span className="h-4 w-4 border-t border-l border-[#315CBB]" />
        <span className="font-mono-tabular text-xs tracking-widest text-[#AAABAE]">
          {HERO_DATA.coordinates}
        </span>
        <span className="h-4 w-4 border-t border-r border-[#315CBB]" />
      </div>

      {/* Main focal typographic hero with subtle 3D zoom-in arrival */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto my-auto w-full max-w-[1440px] py-10"
      >
        <div className="max-w-3xl">
          <p className="font-mono-tabular text-xs md:text-sm tracking-widest text-[#89A9FF] mb-5">
            {HERO_DATA.tagline}
          </p>

          <FloatingDepthTitle depth={16} ambient="slow" className="w-fit">
            <KineticHeading
              as="h1"
              text={HERO_DATA.firstName}
              immediate
              className="font-display text-[clamp(4.5rem,14vw,10.5rem)] leading-[0.88] text-[#F1F0EB] uppercase select-none"
            />
            <KineticHeading
              as="div"
              text={HERO_DATA.lastName}
              immediate
              delay={0.12}
              className="font-display text-[clamp(4.5rem,14vw,10.5rem)] leading-[0.88] text-outline-warm uppercase select-none -mt-1 md:-mt-2"
            />
          </FloatingDepthTitle>

          <motion.p
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-[56ch] text-base md:text-lg leading-relaxed text-[#E2E2E5]"
          >
            {HERO_DATA.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreChambers}
              className="inline-flex items-center gap-3 bg-[#315CBB] px-6 py-3.5 text-sm font-semibold text-[#F1F0EB] hover:bg-[#3d6bd1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Work & Chambers</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenPhotoWall}
              className="inline-flex items-center gap-2 border border-[#252E3D] bg-[#101214]/90 px-6 py-3.5 text-sm font-medium text-[#F1F0EB] hover:border-[#89A9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Open {ALL_WALL_PHOTOS.length}-Photo Endless Wall</span>
              <ArrowUpRight className="h-4 w-4 text-[#89A9FF]" aria-hidden="true" />
            </button>
          </motion.div>
        </div>
      </motion.div>

      {/* Full-width 4-Column Track Record Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-[1440px]"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#252E3D] pt-6 gap-6">
          {HERO_DATA.highlights.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <span className="font-display text-2xl md:text-3xl text-[#F1F0EB] tracking-tight">
                {item.value}
              </span>
              <span className="text-xs md:text-sm text-[#AAABAE]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

/* ============================================================================
   02. SPATIAL CHAMBERS — ALTERNATING 3D LEFT/RIGHT SWEEP + ROTATE-Y
   ============================================================================ */
function ChambersSection({
  onContact,
  onOpenPhotoWall,
}: {
  onContact: () => void;
  onOpenPhotoWall: () => void;
}) {
  const [activeChamberFilter, setActiveChamberFilter] = useState<string>('all');

  const visibleChambers =
    activeChamberFilter === 'all'
      ? CHAMBERS
      : CHAMBERS.filter((c) => c.id === activeChamberFilter);

  return (
    <section
      id="chambers"
      className="relative border-b border-[#252E3D] bg-[#080A0F]/88 overflow-hidden"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-12 py-20 border-b border-[#252E3D]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-3">
              01. Creative Dimensions
            </p>
            <FloatingDepthTitle depth={10} ambient="alt" className="w-fit">
              <KineticHeading
                as="h2"
                text="WHAT I DO"
                className="font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.92] text-[#F1F0EB] uppercase"
              />
            </FloatingDepthTitle>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-5">
            <div
              role="group"
              aria-label="Filter creative chambers"
              className="flex flex-wrap items-center gap-1 border border-[#252E3D] bg-[#101214] p-1"
            >
              <button
                type="button"
                onClick={() => setActiveChamberFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeChamberFilter === 'all'
                    ? 'bg-[#315CBB] text-[#F1F0EB]'
                    : 'text-[#AAABAE] hover:text-[#F1F0EB]'
                }`}
              >
                All Four
              </button>
              {CHAMBERS.map((chamber) => (
                <button
                  key={chamber.id}
                  type="button"
                  onClick={() => setActiveChamberFilter(chamber.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeChamberFilter === chamber.id
                      ? 'bg-[#315CBB] text-[#F1F0EB]'
                      : 'text-[#AAABAE] hover:text-[#F1F0EB]'
                  }`}
                >
                  {chamber.number}. {chamber.title.split(' ')[0]}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono-tabular text-[#AAABAE]">
              <button
                type="button"
                onClick={onContact}
                className="text-[#F1F0EB] hover:text-[#89A9FF] transition-colors cursor-pointer"
              >
                Looking to hire Sharan?
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onContact}
                className="text-[#F1F0EB] hover:text-[#89A9FF] transition-colors cursor-pointer"
              >
                Have a project? Let&apos;s collaborate
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={onOpenPhotoWall}
                className="text-[#89A9FF] hover:text-[#F1F0EB] transition-colors cursor-pointer"
              >
                View full archive
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Alternating Left-to-Right / Right-to-Left 3D Chamber Entrances */}
      <div>
        {visibleChambers.map((chamber, idx) => (
          <ChamberArticle
            key={chamber.id}
            chamber={chamber}
            altSurface={idx % 2 === 1}
            fromLeft={idx % 2 === 0}
          />
        ))}
      </div>
    </section>
  );
}

function ChamberArticle({
  chamber,
  altSurface,
  fromLeft,
}: {
  chamber: (typeof CHAMBERS)[number];
  altSurface: boolean;
  fromLeft: boolean;
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        x: fromLeft ? -56 : 56,
        rotateY: fromLeft ? 7 : -7,
        scale: 0.95,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        rotateY: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1300 }}
      className={`group relative min-h-[490px] overflow-hidden border-b border-[#252E3D] last:border-b-0 ${
        altSurface ? 'bg-[#0D1522]/90' : 'bg-[#080A0F]/85'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <ResilientImage
          src={chamber.photo}
          alt={chamber.photoAlt}
          className="h-full w-full object-cover opacity-28 transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className={`absolute inset-0 ${
            altSurface
              ? 'bg-gradient-to-r from-[#0D1522]/96 via-[#0D1522]/82 to-[#0D1522]/58'
              : 'bg-gradient-to-r from-[#080A0F]/96 via-[#080A0F]/80 to-[#080A0F]/52'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[490px] max-w-[1440px] flex-col justify-between px-5 md:px-12 py-12">
        <div className="flex items-center justify-between border-b border-[#252E3D]/80 pb-5">
          <span className="font-display text-5xl md:text-6xl text-outline-warm leading-none">
            {chamber.number}
          </span>
          <span className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF]">
            Chamber {chamber.number} · {chamber.title}
          </span>
        </div>

        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-end py-10">
          <div className="lg:col-span-6">
            <h3 className="font-display text-4xl md:text-6xl uppercase text-[#F1F0EB] inline-block border-b-2 border-[#315CBB] pb-2 mb-5">
              {chamber.title}
            </h3>
            <p className="text-base md:text-lg leading-relaxed text-[#D8DAE0] max-w-[58ch]">
              {chamber.description}
            </p>

            {chamber.strengths && (
              <div className="mt-7 border-t border-[#252E3D] pt-5">
                <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-3">
                  Leadership Strengths
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#F1F0EB]">
                  {chamber.strengths.map((item, i) => (
                    <span key={item} className="inline-flex items-center gap-4">
                      <span>{item}</span>
                      {i < chamber.strengths!.length - 1 && (
                        <span aria-hidden="true" className="text-[#777D86]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 perspective-stage">
            {chamber.highlights.map((hl) => (
              <PerspectiveCard
                key={hl.title}
                className="h-full border border-[#252E3D] bg-[#111C2B]/90 p-6 hover:border-[#315CBB] transition-colors"
              >
                <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#89A9FF] mb-2">
                  {hl.kicker}
                </p>
                <h4 className="font-display text-2xl md:text-3xl uppercase text-[#F1F0EB] mb-2">
                  {hl.title}
                </h4>
                <p className="text-sm text-[#AAABAE] leading-relaxed">
                  {hl.detail}
                </p>
              </PerspectiveCard>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/* ============================================================================
   03. SELECTED WORK — 3D ZOOM-IN DEPTH REVEAL + DIRECTIONAL CARD SWEEP
   ============================================================================ */
function WorkSection({
  onSelectCaseStudy,
}: {
  onSelectCaseStudy: (study: CaseStudy) => void;
}) {
  const featuredStudy = CASE_STUDIES[0];
  const secondaryStudies = CASE_STUDIES.slice(1);

  return (
    <section
      id="work"
      className="relative border-b border-[#252E3D] bg-[#080A0F]/92 px-5 md:px-12 py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#252E3D] pb-8 mb-12">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-3">
              02. Selected Work, Clubs & Clients
            </p>
            <FloatingDepthTitle depth={10} ambient="slow" className="w-fit">
              <KineticHeading
                as="h2"
                text="FEATURED ARCHIVE"
                className="font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.92] text-[#F1F0EB] uppercase"
              />
            </FloatingDepthTitle>
          </div>
          <p className="text-sm text-[#AAABAE] max-w-sm">
            Select any documentary brief below to inspect the full role, story, and production frames.
          </p>
        </div>

        {/* Featured Case Study: Adastra — Dramatic 3D Zoom-In Reveal */}
        <motion.article
          initial={{ opacity: 0, scale: 0.91, rotateX: 6, y: 34 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1300 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 mb-12 border-b border-[#252E3D] items-stretch"
        >
          <div className="lg:col-span-7 flex flex-col gap-4">
            <PerspectiveCard
              asButton
              onClick={() => onSelectCaseStudy(featuredStudy)}
              ariaLabel={`Inspect ${featuredStudy.title} case study`}
              className="group relative border border-[#252E3D] bg-[#111C2B] hover:border-[#89A9FF] transition-colors"
            >
              <div className="relative h-[320px] md:h-[380px] overflow-hidden">
                <ResilientImage
                  src={featuredStudy.coverPhoto}
                  alt={featuredStudy.coverAlt}
                  className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-[#89A9FF]" aria-hidden="true" />
                <span className="absolute top-3 right-3 h-3.5 w-3.5 border-t border-r border-[#89A9FF]" aria-hidden="true" />
                <span className="absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-[#89A9FF]" aria-hidden="true" />
                <span className="absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-[#89A9FF]" aria-hidden="true" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono-tabular text-[#F1F0EB]">
                  <span>{featuredStudy.frames.length} Production Frames</span>
                  <span className="inline-flex items-center gap-1.5 text-[#89A9FF]">
                    <span>Inspect Brief</span>
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </PerspectiveCard>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {featuredStudy.frames.slice(1).map((frame) => (
                <PerspectiveCard
                  key={frame.caption}
                  asButton
                  onClick={() => onSelectCaseStudy(featuredStudy)}
                  ariaLabel={`View ${frame.caption}`}
                  className="group relative h-36 border border-[#252E3D] bg-[#111C2B] hover:border-[#315CBB] transition-colors"
                >
                  <ResilientImage
                    src={frame.src}
                    alt={frame.caption}
                    className="h-full w-full object-cover opacity-72 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-92"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/85 via-[#080A0F]/25 to-transparent" />
                  <span className="absolute bottom-3 left-3 right-3 font-mono-tabular text-[11px] uppercase tracking-wider text-[#F1F0EB] leading-snug">
                    {frame.caption}
                  </span>
                </PerspectiveCard>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-3">
                {featuredStudy.category}
              </p>
              <h3 className="font-display text-5xl md:text-6xl uppercase text-[#F1F0EB] mb-5">
                {featuredStudy.title}
              </h3>
              <p className="text-base leading-relaxed text-[#AAABAE] mb-8">
                {featuredStudy.summary}
              </p>

              <dl className="border-t border-[#252E3D] divide-y divide-[#252E3D]">
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="font-mono-tabular text-xs uppercase tracking-wider text-[#AAABAE]">
                    Role
                  </dt>
                  <dd className="text-sm font-medium text-[#F1F0EB] text-right">
                    {featuredStudy.role}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="font-mono-tabular text-xs uppercase tracking-wider text-[#AAABAE]">
                    Tenure & Events
                  </dt>
                  <dd className="text-sm font-medium text-[#F1F0EB] text-right">
                    {featuredStudy.timeline}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="font-mono-tabular text-xs uppercase tracking-wider text-[#AAABAE]">
                    Outcome
                  </dt>
                  <dd className="text-sm font-medium text-[#F1F0EB] text-right">
                    {featuredStudy.outcome}
                  </dd>
                </div>
              </dl>
            </div>

            <button
              type="button"
              onClick={() => onSelectCaseStudy(featuredStudy)}
              className="inline-flex w-full sm:w-fit items-center justify-center gap-2 border border-[#315CBB] bg-[#111C2B] px-6 py-3 text-sm font-medium text-[#F1F0EB] hover:bg-[#315CBB] transition-colors cursor-pointer"
            >
              <span>Open Full Brief</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.article>

        {/* Secondary Case Studies (Directional 3D Left / Zoom-In / Right Triad) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 perspective-stage">
          {secondaryStudies.map((study, index) => {
            const col = index % 3;
            const initialPose =
              col === 0
                ? { opacity: 0, x: -38, rotateY: 9, scale: 0.94 }
                : col === 1
                ? { opacity: 0, y: 28, scale: 0.9, rotateX: 8 }
                : { opacity: 0, x: 38, rotateY: -9, scale: 0.94 };

            return (
              <motion.div
                key={study.id}
                initial={initialPose}
                whileInView={{ opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.52,
                  delay: col * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transformPerspective: 1100 }}
              >
                <PerspectiveCard
                  asButton
                  onClick={() => onSelectCaseStudy(study)}
                  ariaLabel={`Open ${study.title} brief`}
                  className="group h-full border border-[#252E3D] bg-[#111C2B] p-5 hover:border-[#89A9FF] transition-colors flex flex-col justify-between gap-5"
                >
                  <div className="relative h-44 overflow-hidden border border-[#252E3D] bg-[#080A0F]">
                    <ResilientImage
                      src={study.coverPhoto}
                      alt={study.coverAlt}
                      className="h-full w-full object-cover opacity-82 transition-transform duration-700 group-hover:scale-106 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/80 via-transparent to-transparent" />
                  </div>

                  <div className="flex-1">
                    <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#89A9FF] mb-1.5">
                      {study.category}
                    </p>
                    <h3 className="font-display text-2xl md:text-3xl uppercase text-[#F1F0EB] mb-2">
                      {study.title}
                    </h3>
                    <p className="text-sm text-[#AAABAE] leading-relaxed">
                      {study.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#252E3D] pt-3 text-xs font-mono-tabular text-[#F1F0EB] group-hover:text-[#89A9FF] transition-colors">
                    <span>View Dossier</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </PerspectiveCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================================
   04. THE JOURNEY — 3D DIRECTIONAL FLIP + ZOOM STAGE
   ============================================================================ */
function JourneySection({
  onTriggerEraWarp,
}: {
  onTriggerEraWarp: (
    label: string,
    sublabel: string,
    direction: number,
    onMidpoint: () => void
  ) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = MILESTONES[activeIndex];

  const selectIndex = (nextIdx: number) => {
    const normalized = (nextIdx + MILESTONES.length) % MILESTONES.length;
    if (normalized === activeIndex) return;
    const nextDir = normalized > activeIndex ? 1 : -1;
    const targetMilestone = MILESTONES[normalized];
    onTriggerEraWarp(
      targetMilestone.year,
      `TIME-SHIFT · ${targetMilestone.label.toUpperCase()}`,
      nextDir,
      () => {
        setDirection(nextDir);
        setActiveIndex(normalized);
      }
    );
  };

  const acts: { key: 'observe' | 'organise' | 'lead'; label: string }[] = [
    { key: 'observe', label: 'I. Observe' },
    { key: 'organise', label: 'II. Organise' },
    { key: 'lead', label: 'III. Lead' },
  ];

  return (
    <section
      id="journey"
      className="relative border-b border-[#252E3D] bg-[#0D1522]/92 px-5 md:px-12 py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#252E3D] pb-8 mb-10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-3">
              03. Chronology · Interactive Camera Time-Shift
            </p>
            <FloatingDepthTitle depth={10} ambient="alt" className="w-fit">
              <KineticHeading
                as="h2"
                text="THE JOURNEY"
                className="font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.92] text-[#F1F0EB] uppercase"
              />
            </FloatingDepthTitle>
          </div>

          <div className="flex items-center gap-6 font-mono-tabular text-xs uppercase tracking-widest">
            {acts.map((act) => {
              const active = current.act === act.key;
              return (
                <span
                  key={act.key}
                  className={`pb-1.5 border-b-2 transition-colors ${
                    active
                      ? 'border-[#315CBB] text-[#89A9FF]'
                      : 'border-transparent text-[#777D86]'
                  }`}
                >
                  {act.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Interactive 7-Era Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 mb-8">
          {MILESTONES.map((ms, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={ms.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => selectIndex(idx)}
                className={`text-left p-4 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#315CBB] bg-[#080A0F] text-[#F1F0EB]'
                    : 'border-[#252E3D] bg-[#080A0F]/60 text-[#AAABAE] hover:border-[#89A9FF]/60'
                }`}
              >
                <span
                  className={`font-display text-2xl block leading-none ${
                    isSelected ? 'text-[#F1F0EB]' : 'text-outline-warm opacity-75'
                  }`}
                >
                  {ms.label}
                </span>
                <span
                  className={`font-mono-tabular text-[11px] uppercase tracking-wider block mt-2 truncate ${
                    isSelected ? 'text-[#89A9FF]' : 'text-[#777D86]'
                  }`}
                >
                  {ms.shortTag}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Camera Zoom-Out -> Shift -> Zoom-In Milestone Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.93, rotateX: 6 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1300 }}
          className="perspective-stage relative border border-[#252E3D] bg-[#080A0F] p-6 md:p-12 overflow-hidden"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{
                opacity: 0,
                scale: 1.18,
                x: direction * 34,
                rotateX: -6,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
                rotateX: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.72,
                x: direction * -34,
                rotateX: 6,
              }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1200 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-6 flex flex-col gap-4">
                <div className="flex items-center gap-3 font-mono-tabular text-xs text-[#777D86]">
                  <span>
                    Step {String(activeIndex + 1).padStart(2, '0')} of{' '}
                    {String(MILESTONES.length).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase">{current.act}</span>
                </div>
                <span className="font-display text-6xl md:text-8xl leading-none text-[#F1F0EB]">
                  {current.year}
                </span>
                <h3 className="font-display text-3xl md:text-4xl uppercase text-[#89A9FF]">
                  {current.title}
                </h3>
                <p className="text-base md:text-lg leading-relaxed text-[#D8DAE0] max-w-[56ch]">
                  {current.desc}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => selectIndex(activeIndex - 1)}
                    aria-label="Previous milestone"
                    className="inline-flex items-center gap-2 border border-[#252E3D] px-4 py-2 text-xs font-mono-tabular uppercase text-[#F1F0EB] hover:border-[#89A9FF] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => selectIndex(activeIndex + 1)}
                    aria-label="Next milestone"
                    className="inline-flex items-center gap-2 border border-[#315CBB] bg-[#111C2B] px-4 py-2 text-xs font-mono-tabular uppercase text-[#F1F0EB] hover:bg-[#315CBB] transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative h-72 md:h-96 overflow-hidden border border-[#252E3D] bg-[#111C2B]">
                  <ResilientImage
                    src={current.photo}
                    alt={current.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 h-3 w-3 border-t border-l border-[#89A9FF]" aria-hidden="true" />
                  <span className="absolute top-3 right-3 h-3 w-3 border-t border-r border-[#89A9FF]" aria-hidden="true" />
                  <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-[#89A9FF]" aria-hidden="true" />
                  <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-[#89A9FF]" aria-hidden="true" />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================================
   05. VISUAL STORYTELLING — OPPOSING 3D BENTO + LAUNCH TO ENDLESS PHOTO WALL
   ============================================================================ */
function GalleryPreviewSection({
  onOpenCategory,
  onOpenPhotoWall,
}: {
  onOpenCategory: (category: GalleryCategory) => void;
  onOpenPhotoWall: () => void;
}) {
  const [wildlife, events, portraits, cinema] = GALLERY_CATEGORIES;

  return (
    <section
      id="gallery"
      className="relative border-b border-[#252E3D] bg-[#080A0F]/92 px-5 md:px-12 py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#252E3D] pb-8 mb-10">
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-3">
              04. Photography Archive
            </p>
            <FloatingDepthTitle depth={10} ambient="slow" className="w-fit">
              <KineticHeading
                as="h2"
                text="VISUAL STORYTELLING"
                className="font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.92] text-[#F1F0EB] uppercase"
              />
            </FloatingDepthTitle>
          </div>
          <span className="font-mono-tabular text-xs uppercase tracking-widest text-[#AAABAE]">
            Four Curated Story Series · {ALL_WALL_PHOTOS.length} Total Photos in Wall
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 perspective-stage">
          <motion.div
            initial={{ opacity: 0, x: -48, rotateY: 8, scale: 0.94 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1200 }}
            className="md:col-span-5 md:row-span-2"
          >
            <GalleryTile
              category={wildlife}
              heightClass="h-[380px] md:h-[520px]"
              onOpen={() => onOpenCategory(wildlife)}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 48, rotateY: -8, scale: 0.94 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.58, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1200 }}
            className="md:col-span-7"
          >
            <GalleryTile
              category={events}
              heightClass="h-[252px]"
              onOpen={() => onOpenCategory(events)}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateX: 8 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.52, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1200 }}
            className="md:col-span-4"
          >
            <GalleryTile
              category={portraits}
              heightClass="h-[252px]"
              onOpen={() => onOpenCategory(portraits)}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 36, rotateY: -8, scale: 0.92 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.52, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1200 }}
            className="md:col-span-3"
          >
            <GalleryTile
              category={cinema}
              heightClass="h-[252px]"
              onOpen={() => onOpenCategory(cinema)}
            />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border border-[#252E3D] bg-[#111C2B] p-6 md:p-8"
        >
          <div>
            <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF] mb-1.5">
              The Complete Collection · {ALL_WALL_PHOTOS.length} Photographs · Endless Loop
            </p>
            <p className="text-base text-[#D8DAE0]">
              Explore every field note, portrait, wildlife frame, and behind-the-scenes moment in an endless 3D Spatial Deck or Infinite Masonry Wall.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenPhotoWall}
            className="inline-flex items-center justify-center gap-2 border border-[#315CBB] bg-[#315CBB] px-6 py-3.5 text-sm font-semibold text-[#F1F0EB] hover:bg-[#3d6bd1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Enter Endless Photo Wall</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function GalleryTile({
  category,
  heightClass,
  onOpen,
}: {
  category: GalleryCategory;
  heightClass: string;
  onOpen: () => void;
}) {
  return (
    <PerspectiveCard
      asButton
      onClick={onOpen}
      ariaLabel={`Open ${category.title} lightbox`}
      className={`group relative ${heightClass} border border-[#252E3D] bg-[#111C2B] hover:border-[#89A9FF] transition-colors flex flex-col justify-between p-6`}
    >
      <ResilientImage
        src={category.coverPhoto}
        alt={category.title}
        className="absolute inset-0 h-full w-full object-cover opacity-72 transition-transform duration-700 group-hover:scale-106 group-hover:opacity-92"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080A0F]/90 via-[#080A0F]/35 to-[#080A0F]/55" />

      <div className="relative z-10 flex items-center justify-between font-mono-tabular text-xs uppercase tracking-wider">
        <span className="text-[#89A9FF]">
          {category.index} / {category.title}
        </span>
        <span className="text-[#D8DAE0]">{category.photos.length} Frames</span>
      </div>

      <div className="relative z-10">
        <p className="font-mono-tabular text-xs uppercase tracking-wider text-[#AAABAE] mb-1">
          {category.subtitle}
        </p>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl uppercase text-[#F1F0EB]">
            {category.title}
          </h3>
          <span className="inline-flex items-center gap-1.5 font-mono-tabular text-xs uppercase text-[#F1F0EB] group-hover:text-[#89A9FF] transition-colors">
            <span>Open</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </div>
    </PerspectiveCard>
  );
}

/* ============================================================================
   06. ABOUT SHARAN — OPPOSING LEFT/RIGHT 3D EDITORIAL SPLIT
   ============================================================================ */
function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#777D86]/40 bg-[#F1F0EB] text-[#101214] px-5 md:px-12 py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Portraits Sweeping in from Left */}
        <motion.div
          initial={{ opacity: 0, x: -56, rotateY: 9, scale: 0.95 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1200 }}
          className="lg:col-span-5 relative pb-10"
        >
          <div className="relative w-4/5 h-[400px] md:h-[460px] border border-[#101214]/20 bg-[#E2E2E5] overflow-hidden">
            <ResilientImage
              src={ABOUT_DATA.profilePhoto}
              alt="Portrait of Sharan Tej"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative z-10 -mt-24 ml-auto w-3/5 h-56 border border-[#101214]/25 bg-[#101214] overflow-hidden shadow-xl animate-float-alt">
            <ResilientImage
              src={ABOUT_DATA.behindTheScenesPhoto}
              alt={ABOUT_DATA.behindTheScenesAlt}
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080A0F]/92 via-[#080A0F]/55 to-transparent px-3.5 py-2.5">
              <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#F1F0EB]">
                {ABOUT_DATA.behindTheScenesCaption}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Copy Sweeping in from Right */}
        <motion.div
          initial={{ opacity: 0, x: 56, rotateY: -8, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.62, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformPerspective: 1200 }}
          className="lg:col-span-7 flex flex-col gap-6"
        >
          <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#315CBB]">
            05. About Sharan Tej
          </p>
          <FloatingDepthTitle depth={8} ambient="none" className="w-fit">
            <KineticHeading
              as="h2"
              text={ABOUT_DATA.headline}
              className="font-display text-4xl md:text-6xl uppercase leading-[0.98] text-[#101214]"
            />
          </FloatingDepthTitle>
          <p className="text-base md:text-lg leading-relaxed text-[#454749] max-w-[60ch]">
            {ABOUT_DATA.body}
          </p>

          <dl className="mt-4 border-t border-[#101214]/15 divide-y divide-[#101214]/15">
            {ABOUT_DATA.pillars.map((pillar) => (
              <div
                key={pillar.label}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline"
              >
                <dt className="sm:col-span-4 font-mono-tabular text-xs uppercase tracking-wider text-[#315CBB]">
                  {pillar.label}
                </dt>
                <dd className="sm:col-span-8 text-sm md:text-base font-medium text-[#101214]">
                  {pillar.value}
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================================================
   07. CONTACT FOOTER — 3D ZOOM-OUT FINALE
   ============================================================================ */
function ContactFooter({ onBackToTop }: { onBackToTop: () => void }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="relative min-h-[72vh] flex flex-col justify-between bg-[#080A0F]/92 px-5 md:px-12 pt-24 pb-10 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, scale: 1.09, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto my-auto flex max-w-4xl flex-col items-center text-center gap-6 py-12"
      >
        <p className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF]">
          06. Open to Meaningful Creative Collaborations
        </p>

        <FloatingDepthTitle depth={12} ambient="slow">
          <h2 className="font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.92] uppercase text-[#F1F0EB] text-balance">
            The next chapter is still being{' '}
            <span className="text-[#89A9FF]">written.</span>
          </h2>
        </FloatingDepthTitle>

        <p className="max-w-xl text-base md:text-lg text-[#AAABAE] leading-relaxed">
          Have a project, collaboration, social media role, or documentary shoot in mind? Let&apos;s build something memorable.
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <a
            href={CONTACT_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#315CBB] px-6 py-3.5 text-sm font-semibold text-[#F1F0EB] hover:bg-[#3d6bd1] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Connect on LinkedIn</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${CONTACT_DATA.email}`}
            className="inline-flex items-center gap-2 border border-[#252E3D] bg-[#111C2B] px-6 py-3.5 text-sm font-medium text-[#F1F0EB] hover:border-[#89A9FF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{CONTACT_DATA.email}</span>
            <ArrowUpRight className="h-4 w-4 text-[#89A9FF]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 border border-[#252E3D] bg-[#101214] px-4 py-3.5 text-sm font-medium text-[#AAABAE] hover:text-[#F1F0EB] hover:border-[#89A9FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#89A9FF]" aria-hidden="true" />
                <span className="text-[#89A9FF]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-[#252E3D] pt-6 font-mono-tabular text-xs uppercase tracking-wider text-[#AAABAE]">
        <span>© Sharan Tej</span>
        <button
          type="button"
          onClick={onBackToTop}
          className="inline-flex items-center gap-1.5 text-[#F1F0EB] hover:text-[#89A9FF] transition-colors cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}

/* ============================================================================
   CASE STUDY 3D DOSSIER MODAL
   ============================================================================ */
function CaseStudyModal({
  study,
  onClose,
  onSelectStudy,
}: {
  study: CaseStudy | null;
  onClose: () => void;
  onSelectStudy: (study: CaseStudy) => void;
}) {
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);

  const handleOpenNext = (dir: number) => {
    if (!study) return;
    const currentIdx = CASE_STUDIES.findIndex((c) => c.id === study.id);
    const nextStudy =
      CASE_STUDIES[(currentIdx + dir + CASE_STUDIES.length) % CASE_STUDIES.length];
    setActiveFrameIdx(0);
    onSelectStudy(nextStudy);
  };

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${study.title} case study dossier`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/92 p-4 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, rotateX: -5, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformPerspective: 1200 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto border border-[#252E3D] bg-[#0B0F17]"
          >
            <div className="flex items-center justify-between border-b border-[#252E3D] px-6 py-4">
              <span className="font-mono-tabular text-xs uppercase tracking-widest text-[#89A9FF]">
                {study.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#252E3D] text-[#F1F0EB] hover:border-[#89A9FF] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="relative aspect-[16/10] overflow-hidden border border-[#252E3D] bg-[#111C2B]">
                  <ResilientImage
                    src={study.frames[activeFrameIdx]?.src ?? study.coverPhoto}
                    alt={study.frames[activeFrameIdx]?.caption ?? study.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="font-mono-tabular text-xs text-[#AAABAE]">
                  {study.frames[activeFrameIdx]?.caption}
                </p>

                {study.frames.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {study.frames.map((frame, i) => (
                      <button
                        key={frame.src}
                        type="button"
                        onClick={() => setActiveFrameIdx(i)}
                        className={`relative h-16 w-24 shrink-0 overflow-hidden border transition-colors cursor-pointer ${
                          i === activeFrameIdx
                            ? 'border-[#89A9FF]'
                            : 'border-[#252E3D] opacity-60 hover:opacity-100'
                        }`}
                      >
                        <ResilientImage
                          src={frame.src}
                          alt={frame.caption}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="font-display text-4xl md:text-5xl uppercase text-[#F1F0EB] mb-3">
                    {study.title}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed text-[#D8DAE0] mb-6">
                    {study.summary}
                  </p>

                  <dl className="border-t border-[#252E3D] divide-y divide-[#252E3D] text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="font-mono-tabular text-xs uppercase text-[#AAABAE]">Role</dt>
                      <dd className="text-[#F1F0EB] text-right">{study.role}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="font-mono-tabular text-xs uppercase text-[#AAABAE]">Scope</dt>
                      <dd className="text-[#F1F0EB] text-right">{study.timeline}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="font-mono-tabular text-xs uppercase text-[#AAABAE]">Outcome</dt>
                      <dd className="text-[#F1F0EB] text-right">{study.outcome}</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex items-center justify-between border-t border-[#252E3D] pt-4">
                  <button
                    type="button"
                    onClick={() => handleOpenNext(-1)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono-tabular uppercase text-[#AAABAE] hover:text-[#F1F0EB] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous Brief</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenNext(1)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono-tabular uppercase text-[#89A9FF] hover:text-[#F1F0EB] cursor-pointer"
                  >
                    <span>Next Brief</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
