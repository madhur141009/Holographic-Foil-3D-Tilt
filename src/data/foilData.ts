export type FoilPaletteId = 'rose' | 'ice' | 'amber' | 'prism';

export interface FoilPalette {
  id: FoilPaletteId;
  name: string;
  base: string;
  baseAlt: string;
  accent: string;
  foilA: string;
  foilB: string;
  foilC: string;
  ink: string;
  muted: string;
}

export const FOIL_PALETTES: FoilPalette[] = [
  {
    id: 'rose',
    name: 'Rose / Champagne',
    base: '#21191d',
    baseAlt: '#100d10',
    accent: '#ffc3a0',
    foilA: '255, 107, 139',
    foilB: '251, 191, 36',
    foilC: '225, 205, 255',
    ink: '#f8f1eb',
    muted: 'rgba(248,241,235,.56)',
  },
  {
    id: 'ice',
    name: 'Ice / Titanium',
    base: '#111922',
    baseAlt: '#0a0d13',
    accent: '#9de9ff',
    foilA: '88, 216, 255',
    foilB: '178, 157, 255',
    foilC: '230, 255, 249',
    ink: '#f0f6f8',
    muted: 'rgba(240,246,248,.56)',
  },
  {
    id: 'amber',
    name: 'Amber / Obsidian',
    base: '#1d1710',
    baseAlt: '#0d0a08',
    accent: '#f7d28c',
    foilA: '251, 191, 36',
    foilB: '255, 117, 75',
    foilC: '255, 227, 179',
    ink: '#faf2e4',
    muted: 'rgba(250,242,228,.56)',
  },
  {
    id: 'prism',
    name: 'Prismatic',
    base: '#171323',
    baseAlt: '#0b0a10',
    accent: '#d8c7ff',
    foilA: '255, 107, 139',
    foilB: '80, 220, 208',
    foilC: '152, 119, 255',
    ink: '#f4efff',
    muted: 'rgba(244,239,255,.56)',
  },
];

export interface CardFormat {
  id: 'member' | 'access' | 'edition';
  index: string;
  eyebrow: string;
  title: string;
  descriptor: string;
  code: string;
  date: string;
  palette: FoilPaletteId;
}

export const CARD_FORMATS: CardFormat[] = [
  {
    id: 'member',
    index: '01',
    eyebrow: 'MEMBER / INFINITE',
    title: 'OPEN FORM',
    descriptor: 'OBJECT No. 001',
    code: 'MEMBER 0001 · 2026',
    date: 'ISSUED 06.26',
    palette: 'rose',
  },
  {
    id: 'access',
    index: '02',
    eyebrow: 'STUDIO / ACCESS',
    title: 'NIGHT STUDY',
    descriptor: 'ADMIT ONE · ALL HOURS',
    code: 'ACCESS 0087 · 2026',
    date: 'VALID ALWAYS',
    palette: 'ice',
  },
  {
    id: 'edition',
    index: '03',
    eyebrow: 'ARCHIVE / EDITION 03',
    title: 'AFTERIMAGE',
    descriptor: 'COLLECTOR SPECIMEN',
    code: 'ARCHIVE 0303 · 2026',
    date: 'SERIES 03 / 12',
    palette: 'amber',
  },
];

export const FOIL_LAYERS = [
  {
    index: '01',
    label: 'SPECTRAL FILM',
    copy: 'A layered conic interference field refracts through rose, champagne and glacier at the pointer angle.',
  },
  {
    index: '02',
    label: 'SPECULAR GLARE',
    copy: 'A moving softbox highlight follows the cursor and blooms across the card surface.',
  },
  {
    index: '03',
    label: 'EMBOSSED GRAIN',
    copy: 'Fine diffraction lines and micrograin catch the light without washing out the typography.',
  },
];