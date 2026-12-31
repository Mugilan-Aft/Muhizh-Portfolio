export interface ProjectTheme {
  slot: string;
  bg: string;
  word: string;
  tagBg: string;
  tagInk: string;
  ink: string;
  ring: string;
}

export const PROJECT_THEMES: readonly ProjectTheme[] = [
  {
    slot: 'orange',
    bg: '#FA8005',
    word: '#FCD805',
    tagBg: '#FFDC13',
    tagInk: '#D7791A',
    ink: '#FFDC13',
    ring: '#FFF1A2',
  },
  {
    slot: 'sky',
    bg: '#50CBFF',
    word: '#007DB2',
    tagBg: '#1B87B8',
    tagInk: '#8BD8F5',
    ink: '#1B87B8',
    ring: '#A8DCF0',
  },
  {
    slot: 'coral',
    bg: '#FF7B5F',
    word: '#A82712',
    tagBg: '#9E2A12',
    tagInk: '#F2A08C',
    ink: '#9E2A12',
    ring: '#FFD9C2',
  },
  {
    slot: 'indigo',
    bg: '#2E3EAC',
    word: '#101E83',
    tagBg: '#172795',
    tagInk: '#B0B9FA',
    ink: '#919CFF',
    ring: '#D9D2F7',
  },
  {
    slot: 'lime',
    bg: '#B6FE00',
    word: '#52AF16',
    tagBg: '#52AF16',
    tagInk: '#E7FF8F',
    ink: '#52AF16',
    ring: '#E4F7A8',
  },
  {
    slot: 'yellow',
    bg: '#F7D000',
    word: '#A88700',
    tagBg: '#A88700',
    tagInk: '#FFEDA0',
    ink: '#8A6F00',
    ring: '#FFF0B0',
  },
] as const;

export function getProjectTheme(indexOrSlot: number | string): ProjectTheme {
  if (typeof indexOrSlot === 'number') {
    return PROJECT_THEMES[((indexOrSlot % PROJECT_THEMES.length) + PROJECT_THEMES.length) % PROJECT_THEMES.length]!;
  }
  const found = PROJECT_THEMES.find((t) => t.slot === indexOrSlot);
  return found ?? PROJECT_THEMES[0]!;
}

export const PRELOADER_SHEET_COLORS = [
  '#B6FE00', // Top lime
  '#FF7B5F', // Coral
  '#FA8005', // Orange
  '#F7D000', // Yellow
  '#B6FE00', // Lime
  '#50CBFF', // Sky
  '#2E3EAC', // Indigo
] as const;
