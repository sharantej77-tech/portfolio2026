export type SectionId =
  | 'hero'
  | 'chambers'
  | 'work'
  | 'journey'
  | 'gallery'
  | 'about'
  | 'contact';

export const photoUrl = (filename: string) =>
  `/photos/${encodeURIComponent(filename)}`;

export const HERO_DATA = {
  firstName: 'SHARAN',
  lastName: 'TEJ',
  tagline: 'Engineer by degree · Storyteller by passion · Python, pixels & purpose',
  summary:
    'A multidisciplinary creative exploring the intersection of technology, marketing, event leadership, and visual storytelling — from Drones & Robotics clubs to social media internships and independent client shoots.',
  coordinates: '12.9716° N · 77.5946° E · Bengaluru',
  heroPhoto: photoUrl('landscape.jpg'),
  highlights: [
    { value: '1.5–2 Yrs', label: 'Adastra Drones & Robotics · Media Lead' },
    { value: '10–15', label: 'External Freelance Client Projects' },
    { value: '24h & 48h', label: 'Hackathon Media Teams Led' },
    { value: 'Roboron', label: 'Social Media Manager Intern' },
  ],
};

export interface ChamberItem {
  id: string;
  number: string;
  title: string;
  description: string;
  photo: string;
  photoAlt: string;
  highlights: {
    kicker: string;
    title: string;
    detail: string;
  }[];
  strengths?: string[];
}

export const CHAMBERS: ChamberItem[] = [
  {
    id: 'technology',
    number: '01',
    title: 'Technology',
    description:
      'Information Science Engineering, frontend web architecture, BlockMedChain decentralized medical record exploration, and hands-on drone simulation & robotics club work with Adastra.',
    photo: photoUrl('dronetech.jpg'),
    photoAlt: 'Drone technology and engineering research',
    highlights: [
      {
        kicker: 'Engineering Research',
        title: 'BlockMedChain',
        detail: 'Decentralized health records architecture',
      },
      {
        kicker: 'Drones & Robotics Club · 1.5–2 Yrs',
        title: 'Adastra Tech',
        detail: 'Drone simulation research & frontend systems',
      },
    ],
  },
  {
    id: 'marketing',
    number: '02',
    title: 'Marketing & Strategy',
    description:
      'Social media management as an intern at Roboron, campaign planning, content systems, and brand storytelling structured for real audience growth.',
    photo: photoUrl('photo_21_2026-12-09_12-21-23.jpg'),
    photoAlt: 'Creative campaign planning and production',
    highlights: [
      {
        kicker: 'Internship · Social Media Manager',
        title: 'Roboron',
        detail: 'Content strategy, brand voice & social growth',
      },
      {
        kicker: 'Campaign Practice',
        title: 'Digital Strategy',
        detail: 'Launch campaigns, reels & community direction',
      },
    ],
  },
  {
    id: 'leadership',
    number: '03',
    title: 'Leadership & Events',
    description:
      'Media Lead at Adastra (Drones & Robotics Club) for the past 1.5–2 years, leading the media team across 24-hour and 48-hour hackathons, and currently Media Lead at TEDxCITBengaluru alongside live photography workshops.',
    photo: photoUrl('photo_53_2026-12-09_13-27-35.jpg'),
    photoAlt: 'Live event leadership and media production',
    highlights: [
      {
        kicker: 'Drones & Robotics Club · Media Lead',
        title: 'Adastra',
        detail: '1.5–2 years leading the media team across 24h & 48h hackathons',
      },
      {
        kicker: 'Current Role · Media Lead',
        title: 'TEDxCITBengaluru',
        detail: 'Leading stage visuals & multi-camera media team now',
      },
    ],
    strengths: [
      'Media team leadership',
      '24h & 48h hackathon media',
      'Live visual coverage',
      'Workshop facilitation',
    ],
  },
  {
    id: 'storytelling',
    number: '04',
    title: 'Visual Storytelling',
    description:
      'Independently delivered 10–15 external freelance projects — spanning wildlife, live tech events, brand shoots, portraits, travel, and international award-winning filmmaking.',
    photo: photoUrl('photo_44_2026-12-09_13-27-35.jpg'),
    photoAlt: 'Cinematography and documentary photography',
    highlights: [
      {
        kicker: 'First International Win · 2023',
        title: 'Film Award',
        detail: 'International filmmaking recognition',
      },
      {
        kicker: 'Independent Practice',
        title: '10–15 Freelance Works',
        detail: 'External client shoots, events & commercial media',
      },
    ],
  },
];

export interface CaseStudy {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  role: string;
  timeline: string;
  outcome: string;
  coverPhoto: string;
  coverAlt: string;
  frames: { src: string; caption: string }[];
  featured?: boolean;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'adastra',
    category: 'Featured · Drones & Robotics Club',
    title: 'Adastra',
    subtitle: 'Media Lead for 1.5–2 years · 24-hour & 48-hour hackathons',
    summary:
      'Active core member and Media Lead at Adastra, the Drones & Robotics Club, for the past 1.5 to 2 years. Led the media team covering flagship 24-hour and 48-hour hackathons — directing photography, videography, and real-time visual storytelling across robotics builds and workshops.',
    role: 'Media Lead · Drones & Robotics Club',
    timeline: '1.5–2 Years · 24h & 48h Hackathons',
    outcome: 'Led media teams across 24h & 48h hackathons',
    coverPhoto: photoUrl('photo_6_2026-12-09_13-27-42.jpg'),
    coverAlt: 'Adastra Drones and Robotics Club hackathon floor',
    featured: true,
    frames: [
      {
        src: photoUrl('photo_6_2026-12-09_13-27-42.jpg'),
        caption: 'Adastra 48-Hour & 24-Hour Hackathon Coverage',
      },
      {
        src: photoUrl('dronetech.jpg'),
        caption: 'Drones & Robotics Club Hardware',
      },
      {
        src: photoUrl('photo_74_2026-12-09_13-27-35.jpg'),
        caption: 'Media Crew & On-Floor Coverage',
      },
      {
        src: photoUrl('photo_86_2026-12-09_13-27-35.jpg'),
        caption: 'Adastra Live Media Coverage',
      },
    ],
  },
  {
    id: 'roboron',
    category: 'Internship · Social Media',
    title: 'Roboron',
    subtitle: 'Social Media Manager Intern — content strategy & digital growth',
    summary:
      'Worked as a Social Media Manager Intern at Roboron, owning campaign calendars, visual storytelling assets, audience engagement strategy, and consistent digital brand communication.',
    role: 'Social Media Manager Intern',
    timeline: 'Internship',
    outcome: 'Structured content pipeline & brand storytelling',
    coverPhoto: photoUrl('photo_21_2026-12-09_12-21-23.jpg'),
    coverAlt: 'Roboron social media strategy and content creation',
    frames: [
      {
        src: photoUrl('photo_21_2026-12-09_12-21-23.jpg'),
        caption: 'Content Direction & Campaign Planning',
      },
      {
        src: photoUrl('photo_73_2026-12-09_13-27-35.jpg'),
        caption: 'Brand & Community Storytelling',
      },
    ],
  },
  {
    id: 'kognivera',
    category: 'External Hackathon · 24-Hr Shoot',
    title: 'Kognivera',
    subtitle: 'Single 24-hour hackathon coverage for an external company',
    summary:
      'Brought on for a single 24-hour hackathon conducted by Kognivera, documenting participating teams from kickoff through overnight builds and final demos.',
    role: 'Hackathon Media Coverage',
    timeline: 'Single 24-Hour Hackathon',
    outcome: 'Complete 24-hour hackathon visual archive',
    coverPhoto: photoUrl('photo_52_2026-12-09_13-27-35.jpg'),
    coverAlt: 'Multi-camera DSLR kit prepared for the Kognivera 24-hour hackathon',
    frames: [
      {
        src: photoUrl('photo_52_2026-12-09_13-27-35.jpg'),
        caption: 'Multi-Camera 24-Hour Hackathon Kit',
      },
      {
        src: photoUrl('photo_38_2026-12-09_13-27-35.jpg'),
        caption: 'Hackathon Floor Atmosphere',
      },
    ],
  },
  {
    id: 'tedx-cit-bengaluru',
    category: 'Media Lead · Present',
    title: 'TEDxCITBengaluru',
    subtitle: 'Currently serving as Media Lead — stage visuals & speaker identity',
    summary:
      'Currently leading the photography and videography production team for TEDxCITBengaluru, directing speaker portraits, stage documentation, and editorial deliverables.',
    role: 'Media Lead (Current)',
    timeline: 'Present · Flagship Conference',
    outcome: 'Cohesive stage visual identity & speaker archive',
    coverPhoto: photoUrl('photo_55_2026-12-09_13-27-35.jpg'),
    coverAlt: 'TEDxCITBengaluru team on stage',
    frames: [
      {
        src: photoUrl('photo_55_2026-12-09_13-27-35.jpg'),
        caption: 'Stage Documentation',
      },
      {
        src: photoUrl('photo_51_2026-12-09_13-27-35.jpg'),
        caption: 'Speaker & Production Perspectives',
      },
    ],
  },
  {
    id: 'freelance-practice',
    category: 'Independent · 10–15 Projects',
    title: 'Freelance Archive',
    subtitle: '10 to 15 external client works across events, brand & visual media',
    summary:
      'Independently delivered 10 to 15 external freelance assignments outside college — covering live tech summits, brand campaigns, documentary shoots, portraits, and post-production.',
    role: 'Freelance Visual Storyteller & Strategist',
    timeline: '10–15 External Client Works',
    outcome: 'Repeat external clients & diverse commercial portfolio',
    coverPhoto: photoUrl('photo_27_2026-12-09_12-21-23.jpg'),
    coverAlt: 'Behind the lens during external freelance shoots',
    frames: [
      {
        src: photoUrl('photo_27_2026-12-09_12-21-23.jpg'),
        caption: 'On-Location Freelance Coverage',
      },
      {
        src: photoUrl('photo_58_2026-12-09_13-27-35.jpg'),
        caption: 'Editorial Portrait & Location Study',
      },
    ],
  },
  {
    id: 'google-devfest',
    category: 'Event Media · 2026',
    title: 'Google DevFest',
    subtitle: 'Bengaluru 2026 developer community media coverage',
    summary:
      'Captured keynote moments, developer discussions, and candid community interactions across Google DevFest Bengaluru 2026.',
    role: 'Event Media & Photography',
    timeline: 'Bengaluru 2026',
    outcome: 'High-energy community & keynote visual archive',
    coverPhoto: photoUrl('photo_1_2026-12-09_13-27-42.jpg'),
    coverAlt: 'Photographer documenting Google DevFest Bengaluru',
    frames: [
      {
        src: photoUrl('photo_1_2026-12-09_13-27-42.jpg'),
        caption: 'Google DevFest Bengaluru 2026',
      },
      {
        src: photoUrl('photo_27_2026-12-09_12-21-23.jpg'),
        caption: 'Behind the Lens on the Floor',
      },
    ],
  },
  {
    id: 'tech-summit',
    category: 'Flycamp · External Event',
    title: 'Tech Summit',
    subtitle: 'Bengaluru Tech Summit media work with Flycamp',
    summary:
      'Collaborated with Flycamp to deliver crisp on-ground event photography and visual storytelling across Bengaluru Tech Summit sessions and showcases.',
    role: 'Event Media with Flycamp',
    timeline: 'Bengaluru Tech Summit',
    outcome: 'Editorial coverage for partner showcases',
    coverPhoto: photoUrl('photo_63_2026-12-09_13-27-35.jpg'),
    coverAlt: 'Outdoor event coverage at Bengaluru Tech Summit',
    frames: [
      {
        src: photoUrl('photo_63_2026-12-09_13-27-35.jpg'),
        caption: 'Bengaluru Tech Summit Coverage',
      },
      {
        src: photoUrl('photo_73_2026-12-09_13-27-35.jpg'),
        caption: 'Team & Field Dispatch',
      },
    ],
  },
];

export interface MilestoneItem {
  id: string;
  label: string;
  shortTag: string;
  act: 'observe' | 'organise' | 'lead';
  year: string;
  title: string;
  desc: string;
  photo: string;
}

export const MILESTONES: MilestoneItem[] = [
  {
    id: '2019',
    label: '2019',
    shortTag: 'Photography',
    act: 'observe',
    year: '2019',
    title: 'Started Exploring Photography',
    desc: 'First steps into visual observation — learning how framing, natural light, and patience turn ordinary environments into deliberate stories.',
    photo: photoUrl('photo_1_2026-12-09_12-21-22.jpg'),
  },
  {
    id: '2022',
    label: '2022',
    shortTag: 'DSLR Craft',
    act: 'observe',
    year: '2022',
    title: 'Began DSLR Photography',
    desc: 'Transitioned to dedicated DSLR workflows, building technical control over optics, exposure, and documentary composition.',
    photo: photoUrl('photo_10_2026-12-09_12-21-23.jpg'),
  },
  {
    id: '2023',
    label: '2023',
    shortTag: 'International Win',
    act: 'observe',
    year: '2023',
    title: 'Won First International Film Award',
    desc: 'Earned a first international recognition for filmmaking — cementing visual storytelling and motion direction as core creative pillars.',
    photo: photoUrl('photo_22_2026-12-09_12-21-23.jpg'),
  },
  {
    id: 'adastra',
    label: 'Adastra',
    shortTag: 'Drones & Robotics',
    act: 'organise',
    year: '1.5–2 YRS',
    title: 'Media Lead · Adastra Drones & Robotics Club',
    desc: 'Part of Adastra (Drones & Robotics Club) for the past 1.5–2 years, stepping up as Media Lead and leading the media team across 24-hour and 48-hour hackathons.',
    photo: photoUrl('dronetech.jpg'),
  },
  {
    id: 'roboron',
    label: 'Roboron',
    shortTag: 'Social Media Intern',
    act: 'organise',
    year: 'INTERNSHIP',
    title: 'Social Media Manager Intern at Roboron',
    desc: 'Joined Roboron as a Social Media Manager Intern, translating technical and brand initiatives into structured social media campaigns and audience growth.',
    photo: photoUrl('photo_21_2026-12-09_12-21-23.jpg'),
  },
  {
    id: 'tedx',
    label: 'TEDx',
    shortTag: 'Media Lead · Now',
    act: 'lead',
    year: 'PRESENT',
    title: 'TEDxCITBengaluru Media Lead (Current)',
    desc: 'Currently serving as Media Lead for TEDxCITBengaluru, directing stage visuals, speaker portraits, and live event storytelling.',
    photo: photoUrl('photo_51_2026-12-09_13-27-35.jpg'),
  },
  {
    id: 'recent',
    label: 'External',
    shortTag: '10–15 Freelance',
    act: 'lead',
    year: 'RECENT',
    title: '10–15 Independent Freelance Works, DevFest & BTS',
    desc: 'Independently delivered 10–15 external freelance assignments outside college alongside Google DevFest Bengaluru 2026 and Bengaluru Tech Summit coverage with Flycamp.',
    photo: photoUrl('photo_27_2026-12-09_12-21-23.jpg'),
  },
];

export interface GalleryCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  coverPhoto: string;
  photos: string[];
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    id: 'wildlife',
    index: '01',
    title: 'Wildlife',
    subtitle: 'Field Notes · Natural Light',
    description: 'Patiently waited natural frames capturing stillness, movement, and texture in the wild.',
    coverPhoto: photoUrl('photo_72_2026-12-09_13-27-35.jpg'),
    photos: [
      photoUrl('photo_72_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_71_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_70_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_69_2026-12-09_13-27-35.jpg'),
    ],
  },
  {
    id: 'events',
    index: '02',
    title: 'Events',
    subtitle: 'Live · Documentary',
    description: 'High-tempo 24h & 48h hackathons, speaker stages, and live company shoots documented without interrupting the room.',
    coverPhoto: photoUrl('photo_38_2026-12-09_13-27-35.jpg'),
    photos: [
      photoUrl('photo_38_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_55_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_53_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_6_2026-12-09_13-27-42.jpg'),
    ],
  },
  {
    id: 'portraits-travel',
    index: '03',
    title: 'Portraits & Travel',
    subtitle: 'People · Places',
    description: 'Human portraits, mountain horizons, and quiet in-between places observed on the road.',
    coverPhoto: photoUrl('photo_58_2026-12-09_13-27-35.jpg'),
    photos: [
      photoUrl('photo_58_2026-12-09_13-27-35.jpg'),
      photoUrl('potrate (1).jpg'),
      photoUrl('potrate (2).jpg'),
      photoUrl('landscape.jpg'),
    ],
  },
  {
    id: 'cinematography',
    index: '04',
    title: 'Cinematography',
    subtitle: 'Light · Movement · Story',
    description: 'Atmospheric lighting studies, motion frames, and narrative visual sequences.',
    coverPhoto: photoUrl('photo_35_2026-12-09_13-27-35.jpg'),
    photos: [
      photoUrl('photo_35_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_44_2026-12-09_13-27-35.jpg'),
      photoUrl('photo_22_2026-12-09_12-21-23.jpg'),
      photoUrl('photo_85_2026-12-09_13-27-35.jpg'),
    ],
  },
];

export const ABOUT_DATA = {
  profilePhoto: photoUrl('photo_87_2026-12-09_13-27-35.jpg'),
  behindTheScenesPhoto: photoUrl('photo_39_2026-12-09_13-27-35.jpg'),
  behindTheScenesAlt: 'Sharan Tej receiving the Sundarban International Film Festival award on stage',
  behindTheScenesCaption: 'SIFF · International Film Award',
  headline: 'Engineer by degree. Storyteller by passion.',
  body: 'Trained in Information Science Engineering, working across systems architecture, social media management, live event leadership, and documentary photography. Currently Media Lead at TEDxCITBengaluru and Media Lead at Adastra (Drones & Robotics Club) for the past 1.5–2 years, alongside a Social Media Manager internship at Roboron and 10–15 independent external freelance client works.',
  pillars: [
    { label: 'Clubs & Leadership', value: 'Adastra Drones & Robotics Club (Media Lead, 1.5–2 Yrs · 24h & 48h Hackathons) · TEDxCITBengaluru (Current Media Lead)' },
    { label: 'Internship & Freelance', value: 'Roboron (Social Media Manager Intern) · 10–15 Independent External Freelance Works' },
    { label: 'Engineering & Film', value: 'Information Science · BlockMedChain · Drone Simulation · SIFF International Film Award 2023' },
  ],
};

export const KINETIC_RIBBONS = {
  disciplines: [
    'ADASTRA MEDIA LEAD',
    '24H & 48H HACKATHONS',
    'TEDXCITBENGALURU',
    'ROBORON SOCIAL MEDIA INTERN',
    '10–15 INDEPENDENT FREELANCE WORKS',
    'SIFF INTERNATIONAL FILM AWARD',
  ],
  craft: [
    'CAMERA DIRECTION',
    'DRONES & ROBOTICS',
    'DOCUMENTARY VISUALS',
    'INFORMATION SCIENCE',
    'VISUAL STORYTELLING',
    'BENGALURU 12.97° N',
  ],
};

export const CONTACT_DATA = {
  linkedin: 'https://www.linkedin.com/in/sharan-tej-1237b32bb/?skipRedirect=true',
  email: 'sharantej77@gmail.com',
};

// Complete curated Photo Wall list (matching photos.html, respecting omittedPhotos)
const EARLY_PHOTOS = [
  'dronetech.jpg',
  'landscape.jpg',
  'potrate (1).jpg',
  'potrate (2).jpg',
  ...[1, 5, 6, 7].map((n) => `photo_${n}_2026-12-09_12-21-22.jpg`),
  ...[...Array.from({ length: 15 }, (_, i) => i + 8), 24, 25, 26, 27, 28].map(
    (n) => `photo_${n}_2026-12-09_12-21-23.jpg`
  ),
];

const OMITTED_PHOTOS = new Set([
  'photo_24_2026-12-09_13-27-35.jpg',
  'photo_25_2026-12-09_13-27-35.jpg',
  'photo_26_2026-12-09_13-27-35.jpg',
  'photo_75_2026-12-09_13-27-35.jpg',
  'photo_80_2026-12-09_13-27-35.jpg',
  'photo_82_2026-12-09_13-27-35.jpg',
]);

const RECENT_PHOTOS = Array.from(
  { length: 92 },
  (_, i) => `photo_${i + 1}_2026-12-09_13-27-35.jpg`
).filter((filename) => !OMITTED_PHOTOS.has(filename));

const EXTRA_PHOTOS = Array.from(
  { length: 10 },
  (_, i) => `photo_${i + 1}_2026-12-09_13-27-42.jpg`
);

export interface PhotoWallItem {
  id: string;
  filename: string;
  src: string;
  series: 'Early Archive' | 'Field & Events' | 'Recent Frames';
  frameNumber: string;
}

export const ALL_WALL_PHOTOS: PhotoWallItem[] = [
  ...EARLY_PHOTOS.map((filename) => ({
    filename,
    series: 'Early Archive' as const,
  })),
  ...RECENT_PHOTOS.map((filename) => ({
    filename,
    series: 'Field & Events' as const,
  })),
  ...EXTRA_PHOTOS.map((filename) => ({
    filename,
    series: 'Recent Frames' as const,
  })),
].map((item, idx) => ({
  id: `frame-${idx + 1}`,
  filename: item.filename,
  src: photoUrl(item.filename),
  series: item.series,
  frameNumber: String(idx + 1).padStart(3, '0'),
}));
