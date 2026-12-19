#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const USERNAME = 'raghvendrasingh-01';
const NAME = 'Raghvendra Singh';
const TAGLINE = 'Full-Stack, AI & Systems Engineer · IIIT Bhubaneswar';
const LINKS = {
  portfolio: 'https://raghvendrasingh-01.github.io/',
  linkedin: 'https://www.linkedin.com/in/raghvendra-singh-480ab536b/',
  leetcode: 'https://leetcode.com/u/raghvendrasingh-01/',
  codeforces: 'https://codeforces.com/profile/raghvendrasingh_01',
  email: 'mailto:raghvendrasingh1811@gmail.com',
};
const PROJECTS = [
  { id: 'MSN-01', slug: 'pulse', name: 'Pulse', repo: 'https://github.com/raghvendrasingh-01/pulse', live: 'https://pulse-one-cyan.vercel.app/', url: 'https://pulse-one-cyan.vercel.app/', pill: 'LIVE', blurb: 'AI Chief of Staff with Deadline Radar and calendar bin-packing.', cardBlurb: 'AI Chief of Staff · Deadline Radar & calendar bin-packing', stack: 'Next.js 16 · FastAPI · Supabase · Clerk', accentDark: '#FF7A1A', accentLight: '#D95B00', ghost: 'Pulse', ghostRole: 'AI CHIEF OF STAFF', ghostDark: '#FF5A36', ghostLight: '#D9431E' },
  { id: 'MSN-02', slug: 'keypulse', name: 'KeyPulse', repo: 'https://github.com/raghvendrasingh-01/typing-speed-test', live: 'https://typing-speed-test-gilt-omega.vercel.app/', url: 'https://typing-speed-test-gilt-omega.vercel.app/', pill: 'LIVE', blurb: 'Editorial adaptive typing studio with 7 console inks and Web Audio switches.', cardBlurb: 'Editorial adaptive typing studio · 7 inks & Web Audio switches', stack: 'React 18 · TypeScript · Motion', accentDark: '#00CEA8', accentLight: '#008B72', ghost: 'KeyPulse', ghostRole: 'ADAPTIVE TYPING STUDIO', ghostDark: '#00CEA8', ghostLight: '#008B72' },
  { id: 'MSN-03', slug: 'codeforge', name: 'CodeForge', repo: 'https://github.com/raghvendrasingh-01/CodeForge', live: '', url: 'https://github.com/raghvendrasingh-01/CodeForge', pill: 'REPO', blurb: 'Vim-inspired modal terminal text editor in modern C++17.', cardBlurb: 'Vim-inspired modal terminal text editor in modern C++17', stack: 'C++17 · POSIX Terminal · Systems', accentDark: '#E8B86D', accentLight: '#A86F1F', ghost: 'CodeForge', ghostRole: 'C++17 TERMINAL EDITOR', ghostDark: '#E8B86D', ghostLight: '#A86F1F' },
  { id: 'MSN-04', slug: 'resume-ai', name: 'Resume AI', repo: 'https://github.com/raghvendrasingh-01/resume-screening-system', live: 'https://resume-screening-system-omega.vercel.app/', url: 'https://resume-screening-system-omega.vercel.app/', pill: 'LIVE', blurb: 'Semantic NLP matcher and multi-model RAG career coach.', cardBlurb: 'Semantic NLP matcher & multi-model RAG career coach', stack: 'FastAPI · NLP · OpenRouter · React', accentDark: '#F472B6', accentLight: '#C63B68', ghost: 'Resume AI', ghostRole: 'RAG CAREER COACH', ghostDark: '#FF5C8A', ghostLight: '#C63B68' },
  { id: 'MSN-05', slug: 'portfolio-3d', name: '3D Spatial Portfolio', repo: 'https://github.com/raghvendrasingh-01/raghvendrasingh-01.github.io', live: 'https://raghvendrasingh-01.github.io/', url: 'https://raghvendrasingh-01.github.io/', pill: 'LIVE', blurb: 'Interactive 3D Desktop OS, WebGL paper-crumple stages and Black/White Hole tunnel.', cardBlurb: 'Interactive 3D Desktop OS, paper-crumple stages & Singularity', stack: 'Three.js · R3F · TypeScript', accentDark: '#FF7A1A', accentLight: '#D95B00', ghost: '', ghostRole: '', ghostDark: '', ghostLight: '' },
];

const LINK_CARDS = [
  { slug: 'portfolio', label: 'Portfolio', href: LINKS.portfolio, accentDark: '#FF7A1A', accentLight: '#D95B00', width: 124 },
  { slug: 'linkedin', label: 'LinkedIn', href: LINKS.linkedin, accentDark: '#E8B86D', accentLight: '#A86F1F', width: 118 },
  { slug: 'leetcode', label: 'LeetCode', href: LINKS.leetcode, accentDark: '#FF7A1A', accentLight: '#D95B00', width: 126 },
  { slug: 'codeforces', label: 'Codeforces', href: LINKS.codeforces, accentDark: '#00CEA8', accentLight: '#008B72', width: 138 },
  { slug: 'email', label: 'Email', href: LINKS.email, accentDark: '#F5F0E6', accentLight: '#121110', width: 100 },
];

const TECH_STACK = [
  { slug: 'cpp17', label: 'C++17', dark: '#FF9A3D', light: '#C9741A' },
  { slug: 'typescript', label: 'TypeScript', dark: '#FF7A1A', light: '#D95B00' },
  { slug: 'python', label: 'Python', dark: '#00CEA8', light: '#008B72' },
  { slug: 'java', label: 'Java', dark: '#E8B86D', light: '#A86F1F' },
  { slug: 'react', label: 'React', dark: '#00CEA8', light: '#008B72' },
  { slug: 'nextjs', label: 'Next.js', dark: '#F5F0E6', light: '#121110' },
  { slug: 'threejs', label: 'Three.js', dark: '#E8B86D', light: '#A86F1F' },
  { slug: 'tailwind-css', label: 'Tailwind CSS', dark: '#00CEA8', light: '#008B72' },
  { slug: 'fastapi', label: 'FastAPI', dark: '#00CEA8', light: '#008B72' },
  { slug: 'nodejs', label: 'Node.js', dark: '#E8B86D', light: '#A86F1F' },
  { slug: 'supabase', label: 'Supabase', dark: '#00CEA8', light: '#008B72' },
  { slug: 'postgresql', label: 'PostgreSQL', dark: '#E8B86D', light: '#A86F1F' },
  { slug: 'docker', label: 'Docker', dark: '#F472B6', light: '#C63B68' },
  { slug: 'linux', label: 'Linux', dark: '#FF7A1A', light: '#D95B00' },
  { slug: 'git', label: 'Git', dark: '#FF7A1A', light: '#D95B00' },
];

const CARD_PALETTES = {
  dark: {
    bg0: '#161412',
    bg1: '#11100F',
    chipBg: '#121110',
    border: '#E8B86D',
    borderOp: 0.22,
    chipBorderOp: 0.2,
    text: '#F5F0E6',
    muted: '#B8B0A4',
    dim: '#8E8579',
    pillBg: '#1B1815',
    pillBorderOp: 0.42,
    dividerOp: 0.16,
    glowOp: 0.11,
  },
  light: {
    bg0: '#FAF6F0',
    bg1: '#EFE9DE',
    chipBg: '#F6F2EA',
    border: '#9A6B22',
    borderOp: 0.28,
    chipBorderOp: 0.26,
    text: '#121110',
    muted: '#5A534A',
    dim: '#6E655A',
    pillBg: '#ECE6DA',
    pillBorderOp: 0.45,
    dividerOp: 0.2,
    glowOp: 0.08,
  },
};

const DAY_MS = 86400000;
const PAC_LOOP_SECONDS = 30;
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

// Singularity hero geometry (Gargantua-inspired Kerr shadow + tilted disk)
const HERO_CX = 682;
const HERO_CY = 182;
const HERO_RS = 52; // Event horizon shadow radius
const HERO_TILT_DEG = -7;
const HERO_TILT = (HERO_TILT_DEG * Math.PI) / 180;
const HERO_ASPECT = 0.23; // Foreshortened disk inclination (~13° viewing angle)
const HERO_RINGS = 10;
const HERO_R0 = 128;
const HERO_RSTEP = 13;

const FALLBACK_LANGUAGES = [
  { name: 'TypeScript', size: 560000 },
  { name: 'Python', size: 140000 },
  { name: 'C++', size: 110000 },
  { name: 'CSS', size: 80000 },
  { name: 'JavaScript', size: 60000 },
];

const HERO_PALETTES = {
  dark: {
    name: 'dark',
    bg0: '#13100E', bg1: '#0B0A0B', bg2: '#070709',
    nebulaWarm: '#FF6A14', nebulaCore: '#FFBE6B', nebulaCool: '#00CEA8',
    starCols: ['#FFFDF8', '#F5F0E6', '#FFE1BA', '#B7E8FF', '#00CEA8'], starOp: [0.16, 0.72],
    einsteinArc: '#FFE6C4', sparkle: '#FFF6E5', sparkleOp: 0.72,
    orbitStroke: '#E8B86D', orbitOp: [0.11, 0.038],
    p0: { r: 0.65, fill: '#756C63', op: 0.36 },
    p1: { r: 0.95, fill: '#E8B86D', op: 0.68 },
    p2: { r: 1.25, fill: '#FF9B42', op: 0.86 },
    p3: { r: 1.6, fill: '#FFE0B2', op: 0.95, halo: '#FF8A2A', hop: 0.16 },
    p4: { r: 2.05, fill: '#FFF9EC', op: 1, halo: '#FFB95C', hop: 0.24 },
    telem: '#E8B86D', telemOp: 0.36,
    shadow: '#010102', shadowEdge: '#2A0F04',
    photonHot: '#FFFFFF', photonWarm: '#FFE8C2', photonMid: '#FF9B38', photonCool: '#A63A0B',
    cyanWhisper: '#00CEA8', cyanWhisperOp: 0.18,
    // Plasma Doppler ramp (approaching left white-gold -> amber -> receding right crimson-smoke)
    dopplerStops: [
      [0.0, '#FFFDF7', 0.96],
      [0.14, '#FFF2CE', 0.94],
      [0.32, '#FFBC63', 0.9],
      [0.54, '#FF7518', 0.84],
      [0.74, '#B93E0A', 0.66],
      [0.9, '#621D07', 0.36],
      [1.0, '#2B0B03', 0.0],
    ],
    archStopsU: [
      [0.0, '#3C1405', 0.0],
      [0.1, '#FFDFAA', 0.85],
      [0.24, '#FFF8E8', 0.96],
      [0.42, '#FFBB5E', 0.92],
      [0.64, '#E85D0E', 0.78],
      [0.84, '#7E2808', 0.44],
      [1.0, '#280B03', 0.0],
    ],
    archStopsL: [
      [0.0, '#3A1305', 0.0],
      [0.14, '#FFE8C2', 0.72],
      [0.32, '#FFA94A', 0.78],
      [0.6, '#C4470B', 0.62],
      [0.86, '#5A1C07', 0.28],
      [1.0, '#240903', 0.0],
    ],
    bloomDiskOp: 0.42,
    bloomArchOp: 0.46,
    filamentWhite: '#FFFDF7',
    filamentGold: '#FFD68A',
    filamentAmber: '#FF8624',
    filamentEmber: '#B83D0A',
    filamentSmoke: '#5C1C07',
    dustLane: '#0D0402',
    dustLaneOp: 0.56,
    flareHot: '#FFF5DC',
    period: [[0, '#FFF6E5'], [0.35, '#FFC27A'], [0.7, '#FF7A1A'], [1, '#D95B00']],
    beacon: '#00CEA8', beaconCore: '#FF7A1A',
    title: '#F5F0E6', eyebrowMain: '#F5F0E6', eyebrowRest: '#B8B0A4', subtitle: '#B8B0A4', label: '#B8B0A4', value: '#F5F0E6',
    divider: '#E8B86D', dividerOp: 0.28, dividerAccent: '#FF7A1A', sepOp: 0.16,
    jetOp: 0.07,
  },
  light: {
    name: 'light',
    bg0: '#F8F3EA', bg1: '#F4EEE4', bg2: '#EAE2D5',
    nebulaWarm: '#D9681A', nebulaCore: '#E89B4C', nebulaCool: '#008B72',
    starCols: ['#5A534A', '#6E6356', '#A87A2E', '#008B72'], starOp: [0.14, 0.38],
    einsteinArc: '#8F5B24', sparkle: '#A87A2E', sparkleOp: 0.55,
    orbitStroke: '#9A6F2C', orbitOp: [0.15, 0.06],
    p0: { r: 0.65, fill: '#B6AB9A', op: 0.48 },
    p1: { r: 0.95, fill: '#A87A2E', op: 0.78 },
    p2: { r: 1.25, fill: '#D95B00', op: 0.9 },
    p3: { r: 1.6, fill: '#B53F00', op: 0.95, halo: '#EE9B48', hop: 0.26 },
    p4: { r: 2.05, fill: '#8E2D00', op: 1, halo: '#E89238', hop: 0.36 },
    telem: '#9A6F2C', telemOp: 0.44,
    shadow: '#090706', shadowEdge: '#3B1807',
    photonHot: '#FFF9EC', photonWarm: '#FFD38A', photonMid: '#D95B00', photonCool: '#6B2407',
    cyanWhisper: '#008B72', cyanWhisperOp: 0.16,
    dopplerStops: [
      [0.0, '#FFF1D2', 0.95],
      [0.14, '#F5B558', 0.95],
      [0.34, '#DF6916', 0.95],
      [0.56, '#AE3E08', 0.9],
      [0.78, '#6B2408', 0.74],
      [0.92, '#3D1506', 0.42],
      [1.0, '#2B1005', 0.0],
    ],
    archStopsU: [
      [0.0, '#4A1E0A', 0.0],
      [0.12, '#F0A44E', 0.86],
      [0.26, '#FFE3B0', 0.94],
      [0.44, '#DF6B16', 0.92],
      [0.66, '#9C3608', 0.8],
      [0.86, '#5A1F08', 0.46],
      [1.0, '#361305', 0.0],
    ],
    archStopsL: [
      [0.0, '#4A1E0A', 0.0],
      [0.16, '#E8963E', 0.76],
      [0.36, '#C9510D', 0.82],
      [0.64, '#8A2F08', 0.68],
      [0.88, '#4D1A06', 0.3],
      [1.0, '#321104', 0.0],
    ],
    bloomDiskOp: 0.36,
    bloomArchOp: 0.38,
    filamentWhite: '#FFF7E4',
    filamentGold: '#F4BE64',
    filamentAmber: '#D95B00',
    filamentEmber: '#8A2D07',
    filamentSmoke: '#4A1A07',
    dustLane: '#1E0904',
    dustLaneOp: 0.48,
    flareHot: '#FFE3B0',
    period: [[0, '#F5A24A'], [0.45, '#D95B00'], [1, '#A84300']],
    beacon: '#008B72', beaconCore: '#D95B00',
    title: '#121110', eyebrowMain: '#121110', eyebrowRest: '#5A534A', subtitle: '#5A534A', label: '#5A534A', value: '#121110',
    divider: '#A87A2E', dividerOp: 0.4, dividerAccent: '#D95B00', sepOp: 0.24,
    jetOp: 0.05,
  },
};

const PAC_PALETTES = {
  dark: {
    bg0: '#12100E', bg1: '#0B0B0C', bg2: '#070709',
    surface: '#121110', surfaceHi: '#181512', bone: '#F5F0E6', muted: '#B8B0A4',
    amber: '#FF7A1A', brass: '#E8B86D', cyan: '#00CEA8', photon: '#FFF6E5', rose: '#FF5C8A',
    wallGap: '#09090B', wallOuter: '#FF7A1A', wallInner: '#00CEA8',
    boardBg: '#0E0D0C',
    hudFill: '#121110', panelFill: '#101011', panelStroke: '#E8B86D',
    text: '#F5F0E6', sub: '#B8B0A4', dim: '#756C63',
    // Real contribution calendar tile levels (0 -> 4) in cohesive Gargantua amber/gold palette
    lvl: [
      { fill: '#171513', stroke: '#25211D' },
      { fill: '#573314', stroke: '#7A471B' },
      { fill: '#9A4B12', stroke: '#C9631A' },
      { fill: '#E06C16', stroke: '#FF9442' },
      { fill: '#FFD063', stroke: '#FFF4CC' },
    ],
    eatenFill: '#121110', eatenStroke: '#3B2F22',
    quietDot: '#4C453E',
    powerCore: '#FFF8EA', powerRing: '#FF9638',
    pacFill: '#FFD447', pacStroke: '#FFF3C4', pacEye: '#121110', pacGlow: '#FFB000',
    fright: '#17327F', frightStroke: '#00CEA8', frightEye: '#F5F0E6', frightMouth: '#F5F0E6',
    flash: '#F5F0E6', flashStroke: '#00CEA8', flashEye: '#17327F', flashMouth: '#17327F', flashPupil: '#17327F',
    pop: '#FFE9C8', popStroke: '#09090B',
    scan: '#FFFFFF', scanOp: 0.025,
    legendText: '#F5F0E6', legendSub: '#B8B0A4',
  },
  light: {
    bg0: '#F9F5EE', bg1: '#F5F0E6', bg2: '#EEE7DA',
    surface: '#ECE6DA', surfaceHi: '#F8F4EC', bone: '#121110', muted: '#5A534A',
    amber: '#D95B00', brass: '#9A6B22', cyan: '#008B72', photon: '#FFFDF7', rose: '#C63B68',
    wallGap: '#F5F0E6', wallOuter: '#D95B00', wallInner: '#008B72',
    boardBg: '#FAF7F1',
    hudFill: '#EDE7DB', panelFill: '#EFE9DE', panelStroke: '#9A6B22',
    text: '#121110', sub: '#5A534A', dim: '#8A8175',
    lvl: [
      { fill: '#E8E1D4', stroke: '#D8CFC0' },
      { fill: '#F4CE96', stroke: '#DDA85F' },
      { fill: '#EA8D3B', stroke: '#C96D1F' },
      { fill: '#CC4E04', stroke: '#A13C02' },
      { fill: '#7D2700', stroke: '#541A00' },
    ],
    eatenFill: '#EFE9DE', eatenStroke: '#CFC3AE',
    quietDot: '#BDB19F',
    powerCore: '#FFF8EA', powerRing: '#D95B00',
    pacFill: '#E39A12', pacStroke: '#121110', pacEye: '#121110', pacGlow: '#D95B00',
    fright: '#1E3A8A', frightStroke: '#008B72', frightEye: '#FFFDF7', frightMouth: '#FFFDF7',
    flash: '#FFFFFF', flashStroke: '#008B72', flashEye: '#1E3A8A', flashMouth: '#1E3A8A', flashPupil: '#1E3A8A',
    pop: '#D95B00', popStroke: '#F6F2EA',
    scan: '#121110', scanOp: 0.02,
    legendText: '#121110', legendSub: '#5A534A',
  },
};

const LANGUAGE_COLORS = {
  dark: {
    TypeScript: '#FF7A1A', Python: '#00CEA8', C: '#E8B86D', 'C++': '#FF9A3D', CSS: '#FF5C8A', JavaScript: '#F5F0E6', Java: '#E8B86D', HTML: '#B8B0A4', Shell: '#00CEA8', CSharp: '#C084FC', Ruby: '#FF5C8A', Go: '#00CEA8', Rust: '#FF9A3D',
    fallback: ['#FF7A1A', '#00CEA8', '#E8B86D', '#FF5C8A', '#F5F0E6'],
  },
  light: {
    TypeScript: '#D95B00', Python: '#008B72', C: '#A86F1F', 'C++': '#C9741A', CSS: '#C63B68', JavaScript: '#5A534A', Java: '#A86F1F', HTML: '#8A8175', Shell: '#008B72', CSharp: '#8B5CF6', Ruby: '#C63B68', Go: '#008B72', Rust: '#C9741A',
    fallback: ['#D95B00', '#008B72', '#B77B25', '#C63B68', '#5A534A'],
  },
};

function isoDay(date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date, amount) {
  return new Date(date.getTime() + amount * DAY_MS);
}

function utcMidnight(date) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

function parseIsoDay(iso) {
  return new Date(`${iso}T00:00:00Z`);
}

function hash32(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function f(value, digits = 2) {
  return Number(value.toFixed(digits)).toString();
}

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function formatNumber(value) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function shortDate(iso) {
  const date = parseIsoDay(iso);
  return `${MONTHS[date.getUTCMonth()]} ${String(date.getUTCDate()).padStart(2, '0')}`;
}

function weekdayShort(iso) {
  return WEEKDAYS[parseIsoDay(iso).getUTCDay()];
}

function formatRange(startIso, endIso) {
  const a = parseIsoDay(startIso);
  const b = parseIsoDay(endIso);
  const am = MONTHS[a.getUTCMonth()];
  const bm = MONTHS[b.getUTCMonth()];
  const ad = String(a.getUTCDate()).padStart(2, '0');
  const bd = String(b.getUTCDate()).padStart(2, '0');
  if (am === bm && a.getUTCFullYear() === b.getUTCFullYear()) {
    return `${am} ${ad}–${bd}`;
  }
  return `${am} ${ad}–${bm} ${bd}`;
}

function generateFallbackDays(windowStart) {
  const days = [];
  const sprintRanges = [[176, 190], [250, 261], [321, 334]];
  for (let i = 0; i < 365; i += 1) {
    const date = addDays(windowStart, i);
    const iso = isoDay(date);
    const dow = date.getUTCDay();
    const weekend = dow === 0 || dow === 6;
    const inSprint = sprintRanges.some(([a, b]) => i >= a && i <= b);
    const r = hash32(`${USERNAME}|${iso}`) / 4294967296;
    const threshold = inSprint ? (weekend ? 0.72 : 0.9) : (weekend ? 0.2 : 0.44);
    let count = 0;
    if (r < threshold) {
      const r2 = (hash32(`count|${USERNAME}|${iso}`) % 10000) / 10000;
      const ceiling = inSprint ? 22 : 11;
      count = 1 + Math.floor(Math.pow(r2, 2.15) * ceiling);
    }
    if (i >= 321 && i <= 334 && count === 0) count = 2;
    if (i === 332) count = 36;
    if (i === 336) count = 27;
    if (i === 183) count = 24;
    if (i === 187) count = 19;
    if (i === 258) count = 16;
    days.push({ date: iso, weekday: dow, count });
  }
  return days;
}

function normalizeDays(rawDays, windowStart) {
  const byDate = new Map();
  for (const day of rawDays) {
    if (day && typeof day.date === 'string') {
      byDate.set(day.date, Number(day.contributionCount) || 0);
    }
  }
  const days = [];
  for (let i = 0; i < 365; i += 1) {
    const date = addDays(windowStart, i);
    const iso = isoDay(date);
    days.push({ date: iso, weekday: date.getUTCDay(), count: byDate.get(iso) ?? 0 });
  }
  return days;
}

function buildCalendarWeeks(days, today) {
  // Build exact GitHub-style Sun..Sat columns covering the full 365-day window (52 or 53 weeks)
  const firstDate = parseIsoDay(days[0].date);
  const startSun = addDays(firstDate, -firstDate.getUTCDay());
  const endSat = addDays(today, 6 - today.getUTCDay());
  const totalDays = Math.round((endSat.getTime() - startSun.getTime()) / DAY_MS) + 1;
  const numWeeks = Math.ceil(totalDays / 7);
  const byDate = new Map(days.map((d) => [d.date, d.count]));
  const minTime = firstDate.getTime();
  const maxTime = today.getTime();

  const weeks = [];
  for (let w = 0; w < numWeeks; w += 1) {
    const col = [];
    for (let r = 0; r < 7; r += 1) {
      const date = addDays(startSun, w * 7 + r);
      const t = date.getTime();
      const iso = isoDay(date);
      const inWindow = t >= minTime && t <= maxTime;
      const count = inWindow ? (byDate.get(iso) ?? 0) : 0;
      col.push({ r, c: w, date: iso, weekday: r, count, inWindow });
    }
    weeks.push(col);
  }
  return { weeks, numWeeks };
}

function computeLevelThresholds(days) {
  const active = days.map((d) => d.count).filter((c) => c > 0).sort((a, b) => a - b);
  if (!active.length) return [2, 5, 12];
  const p90 = active[Math.floor((active.length - 1) * 0.9)];
  if (p90 <= 16) return [2, 5, 12];
  const q = (frac) => active[Math.floor((active.length - 1) * frac)];
  return [
    Math.max(2, q(0.35)),
    Math.max(5, q(0.68)),
    Math.max(12, q(0.88)),
  ];
}

function contributionLevel(count, thresholds) {
  if (count <= 0) return 0;
  if (count <= thresholds[0]) return 1;
  if (count <= thresholds[1]) return 2;
  if (count <= thresholds[2]) return 3;
  return 4;
}

function allocatePercentages(items) {
  const total = items.reduce((sum, item) => sum + item.size, 0) || 1;
  const exact = items.map((item) => (item.size / total) * 100);
  const floors = exact.map((value) => Math.floor(value));
  let remaining = 100 - floors.reduce((sum, value) => sum + value, 0);
  const order = exact
    .map((value, index) => ({ index, remainder: value - Math.floor(value) }))
    .sort((a, b) => b.remainder - a.remainder || a.index - b.index);
  for (let i = 0; i < order.length && remaining > 0; i += 1, remaining -= 1) {
    floors[order[i].index] += 1;
  }
  return floors;
}

function buildLanguages(entries) {
  const sorted = entries
    .filter((entry) => entry && entry.name && entry.size > 0)
    .sort((a, b) => b.size - a.size || a.name.localeCompare(b.name))
    .slice(0, 5);
  if (!sorted.length) return buildLanguages(FALLBACK_LANGUAGES);
  const pcts = allocatePercentages(sorted);
  return sorted.map((entry, index) => ({ ...entry, pct: pcts[index] }));
}

async function fetchGitHubData() {
  const today = utcMidnight(new Date());
  const windowStart = addDays(today, -364);
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return {
      source: 'fallback',
      today,
      windowStart,
      days: generateFallbackDays(windowStart),
      languages: buildLanguages(FALLBACK_LANGUAGES),
    };
  }
  const query = `query ProfileYear($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            contributionCount
            date
            weekday
          }
        }
      }
    }
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, orderBy: {field: PUSHED_AT, direction: DESC}) {
      nodes {
        name
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges {
            size
            node {
              name
            }
          }
        }
      }
    }
  }
}`;
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'raghvendrasingh-profile-generator',
    },
    body: JSON.stringify({
      query,
      variables: {
        login: USERNAME,
        from: `${isoDay(windowStart)}T00:00:00Z`,
        to: `${isoDay(today)}T23:59:59Z`,
      },
    }),
  });
  if (!response.ok) {
    throw new Error(`GitHub GraphQL request failed with HTTP ${response.status}`);
  }
  const payload = await response.json();
  if (Array.isArray(payload.errors) && payload.errors.length) {
    throw new Error(`GitHub GraphQL error: ${payload.errors.map((error) => error.message).join('; ')}`);
  }
  const user = payload.data?.user;
  if (!user) {
    throw new Error('GitHub GraphQL response did not include user data');
  }
  const rawDays = user.contributionsCollection.contributionCalendar.weeks.flatMap((week) => week.contributionDays);
  const days = normalizeDays(rawDays, windowStart);
  const languageSizes = new Map();
  for (const repo of user.repositories?.nodes ?? []) {
    for (const edge of repo.languages?.edges ?? []) {
      const language = edge?.node?.name;
      const size = Number(edge?.size) || 0;
      if (language && size > 0) {
        languageSizes.set(language, (languageSizes.get(language) ?? 0) + size);
      }
    }
  }
  const languages = buildLanguages(
    Array.from(languageSizes, ([name, size]) => ({ name, size })),
  );
  return { source: 'github', today, windowStart, days, languages };
}

function computeStats(days) {
  let total = 0;
  let activeDays = 0;
  let bestDay = days[0];
  let longestStreak = 0;
  let streakStart = null;
  let streakEnd = null;
  let currentStreak = 0;
  let currentStart = null;
  for (const day of days) {
    total += day.count;
    if (day.count > 0) {
      activeDays += 1;
      if (currentStreak === 0) currentStart = day.date;
      currentStreak += 1;
      if (currentStreak > longestStreak) {
        longestStreak = currentStreak;
        streakStart = currentStart;
        streakEnd = day.date;
      }
    } else {
      currentStreak = 0;
      currentStart = null;
    }
    if (day.count > bestDay.count) bestDay = day;
  }
  return {
    total,
    activeDays,
    bestDay,
    bestCount: bestDay.count,
    longestStreak,
    streakStart,
    streakEnd,
  };
}

function heroStops(stops) {
  return stops.map(([offset, color, opacity]) => `<stop offset="${offset}" stop-color="${color}"${opacity !== undefined ? ` stop-opacity="${opacity}"` : ''}/>`).join('');
}

function ellipseArcPath(cx, cy, rx, ry, startDeg, endDeg, steps = 32) {
  const parts = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = ((startDeg + ((endDeg - startDeg) * i) / steps) * Math.PI) / 180;
    const x = cx + rx * Math.cos(t);
    const y = cy + ry * Math.sin(t);
    parts.push(`${i === 0 ? 'M' : 'L'} ${f(x)} ${f(y)}`);
  }
  return parts.join(' ');
}

function warpedArchPath(cx, cy, rx, ry, side, flareX, flareY, steps = 44) {
  // Smooth continuous Gargantua gravitational lensing arch blending organically into the disk plane
  // side = -1 for upper arch, +1 for lower arch
  const parts = [];
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps; // 0 (left wing) -> 0.5 (apex) -> 1 (right wing)
    const angle = Math.PI * (1 - u); // pi -> 0
    const cosA = Math.cos(angle); // -1 -> 1
    const sinA = Math.sin(angle); // 0 -> 1 -> 0
    // Smooth rounded dome curving softly outward at its base into the accretion plane
    const wing = Math.pow(1 - sinA, 3.0);
    const x = cx + cosA * (rx + wing * flareX);
    const y = cy + side * (Math.pow(sinA, 0.86) * ry + wing * flareY);
    parts.push(`${i === 0 ? 'M' : 'L'} ${f(x)} ${f(y)}`);
  }
  return parts.join(' ');
}

function renderHero(theme, stats) {
  const p = HERO_PALETTES[theme];
  const rnd = mulberry32(0x9a4c17);
  const days = stats.days.map((day, index) => ({ i: index, c: day.count }));

  // Bucket 365 days into Keplerian rings (busier days hug inner hot orbits)
  const rings = Array.from({ length: HERO_RINGS }, () => []);
  const activeDays = days.filter((day) => day.c > 0).sort((a, b) => b.c - a.c || a.i - b.i);
  const quietDays = days.filter((day) => day.c === 0).sort((a, b) => a.i - b.i);
  const activeRingCount = 4;
  activeDays.forEach((day, rank) => {
    const ringIndex = Math.min(activeRingCount - 1, Math.floor((rank * activeRingCount) / Math.max(1, activeDays.length)));
    rings[ringIndex].push(day);
  });
  quietDays.forEach((day, rank) => {
    const quietSpan = HERO_RINGS - activeRingCount;
    const ringIndex = activeRingCount + Math.min(quietSpan - 1, Math.floor((rank * quietSpan) / Math.max(1, quietDays.length)));
    rings[ringIndex].push(day);
  });
  rings.forEach((ring) => ring.sort((a, b) => a.i - b.i));

  const ringA = [];
  const ringB = [];
  const ringT = [];
  for (let i = 0; i < HERO_RINGS; i += 1) {
    const a = HERO_R0 + i * HERO_RSTEP;
    ringA.push(a);
    ringB.push(a * HERO_ASPECT * 1.48);
    ringT.push(34 * Math.pow(a / HERO_R0, 1.5));
  }

  const orbPoint = (a, b, theta) => {
    const x0 = a * Math.cos(theta);
    const y0 = b * Math.sin(theta);
    return [
      HERO_CX + x0 * Math.cos(HERO_TILT) - y0 * Math.sin(HERO_TILT),
      HERO_CY + x0 * Math.sin(HERO_TILT) + y0 * Math.cos(HERO_TILT),
    ];
  };

  let orbitSvg = '';
  let particleSvg = '';
  let keyframes = '';
  for (let i = 0; i < HERO_RINGS; i += 1) {
    const a = ringA[i];
    const b = ringB[i];
    const duration = ringT[i];
    const opacity = p.orbitOp[0] + ((p.orbitOp[1] - p.orbitOp[0]) * i) / (HERO_RINGS - 1);
    orbitSvg += `<ellipse cx="${HERO_CX}" cy="${HERO_CY}" rx="${a}" ry="${f(b)}" transform="rotate(${HERO_TILT_DEG} ${HERO_CX} ${HERO_CY})" fill="none" stroke="${p.orbitStroke}" stroke-opacity="${opacity.toFixed(3)}" stroke-width="0.5"/>`;
    const ring = rings[i];
    ring.forEach((day, j) => {
      const theta = (j / ring.length) * Math.PI * 2 + i * 0.31;
      const [x, y] = orbPoint(a, b, theta);
      let radius;
      let fill;
      let particleOpacity;
      let halo = '';
      if (day.c === 0) {
        ({ r: radius, fill, op: particleOpacity } = p.p0);
      } else if (day.c <= 2) {
        ({ r: radius, fill, op: particleOpacity } = p.p1);
      } else if (day.c <= 5) {
        ({ r: radius, fill, op: particleOpacity } = p.p2);
      } else if (day.c <= 10) {
        ({ r: radius, fill, op: particleOpacity } = p.p3);
        halo = `<circle cx="0" cy="0" r="${f(radius * 2.4)}" fill="${p.p3.halo}" opacity="${p.p3.hop}"/>`;
      } else {
        ({ r: radius, fill, op: particleOpacity } = p.p4);
        halo = `<circle cx="0" cy="0" r="${f(radius * 2.7)}" fill="${p.p4.halo}" opacity="${p.p4.hop}"/>`;
      }
      const delay = -((theta / (Math.PI * 2)) * duration).toFixed(2);
      particleSvg += `<g class="pt r${i}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)})" style="animation-delay:${delay}s">${halo}<circle r="${radius}" fill="${fill}" opacity="${particleOpacity}"/></g>`;
    });
    let kf = '';
    const steps = 36;
    for (let k = 0; k <= steps; k += 1) {
      const theta = (k / steps) * Math.PI * 2;
      const [x, y] = orbPoint(a, b, theta);
      kf += `${((k / steps) * 100).toFixed(2)}%{transform:translate(${x.toFixed(2)}px,${y.toFixed(2)}px)}`;
    }
    keyframes += `@keyframes orb${i}{${kf}}`;
  }

  // Deep-space starfield + Einstein-lensed background star arcs near the shadow halo
  let starSvg = '';
  for (let i = 0; i < 165; i += 1) {
    const x = 16 + rnd() * 928;
    const y = 12 + rnd() * 336;
    if (x < 418 && y > 48 && y < 326) continue;
    const dx = x - HERO_CX;
    const dy = y - HERO_CY;
    const dist = Math.hypot(dx, dy);
    if (dist < HERO_RS + 14) continue;
    const radius = 0.3 + Math.pow(rnd(), 2.2) * 1.15;
    const color = p.starCols[Math.floor(rnd() * p.starCols.length)];
    const opacity = p.starOp[0] + rnd() * (p.starOp[1] - p.starOp[0]);
    if (dist > HERO_RS + 34 && dist < 178 && rnd() < 0.36) {
      // Tangentially sheared star arc from gravitational lensing
      const angle = Math.atan2(dy, dx);
      const halfSpan = ((16 / dist) * (0.65 + rnd() * 0.9)) * 0.5;
      const x1 = HERO_CX + dist * Math.cos(angle - halfSpan);
      const y1 = HERO_CY + dist * Math.sin(angle - halfSpan);
      const x2 = HERO_CX + dist * Math.cos(angle + halfSpan);
      const y2 = HERO_CY + dist * Math.sin(angle + halfSpan);
      starSvg += `<path d="M ${f(x1)} ${f(y1)} A ${f(dist)} ${f(dist)} 0 0 1 ${f(x2)} ${f(y2)}" fill="none" stroke="${color}" stroke-width="${f(radius * 1.05)}" stroke-linecap="round" opacity="${f(Math.min(0.75, opacity * 1.15))}"/>`;
    } else {
      starSvg += `<circle cx="${f(x, 1)}" cy="${f(y, 1)}" r="${f(radius)}" fill="${color}" opacity="${f(opacity)}"/>`;
    }
  }
  const sparkles = [[478, 56, 4.4], [888, 60, 3.6], [906, 304, 4.1], [452, 306, 3.2], [798, 38, 3.1], [520, 326, 2.7]];
  for (const [x, y, s] of sparkles) {
    starSvg += `<path d="M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z" fill="${p.sparkle}" opacity="${p.sparkleOp}"/>`;
  }

  // Far-side warped gravitational lensing arches (upper & lower, seamlessly curving into disk wings!)
  let archBloomSvg = '';
  let archUpperSvg = '';
  let archLowerSvg = '';

  // Broad luminous gas shell behind the arches (gives soft volumetric relativistic glow)
  const archShellU = warpedArchPath(HERO_CX, HERO_CY + 1, 60, 62, -1, 56, 1);
  const archShellU2 = warpedArchPath(HERO_CX, HERO_CY + 1, 71, 79, -1, 74, 2);
  const archShellU3 = warpedArchPath(HERO_CX, HERO_CY + 1, 82, 95, -1, 92, 3);
  const archShellL = warpedArchPath(HERO_CX, HERO_CY + 1, 58, 55, 1, 50, 1);
  const archShellL2 = warpedArchPath(HERO_CX, HERO_CY + 1, 69, 69, 1, 68, 2);
  // Continuous soft crescent halo connecting upper & lower arches seamlessly
  archBloomSvg += `<circle cx="${HERO_CX}" cy="${HERO_CY - 8}" r="80" fill="none" stroke="url(#archGradU)" stroke-width="26" opacity="${p.bloomArchOp * (p.name === 'dark' ? 0.42 : 0.34)}" filter="url(#gBlur14)"/>`;
  archBloomSvg += `<path d="${archShellU3}" fill="none" stroke="url(#archGradU)" stroke-width="24" stroke-linecap="round" opacity="${p.bloomArchOp * 0.68}" filter="url(#gBlur14)"/>`;
  archBloomSvg += `<path d="${archShellU2}" fill="none" stroke="url(#archGradU)" stroke-width="15" stroke-linecap="round" opacity="${p.bloomArchOp * 0.95}" filter="url(#gBlur7)"/>`;
  archBloomSvg += `<path d="${archShellU}" fill="none" stroke="url(#archGradU)" stroke-width="8" stroke-linecap="round" opacity="${p.bloomArchOp * 1.25}" filter="url(#gBlur3)"/>`;
  archBloomSvg += `<path d="${archShellL2}" fill="none" stroke="url(#archGradL)" stroke-width="18" stroke-linecap="round" opacity="${p.bloomArchOp * 0.6}" filter="url(#gBlur14)"/>`;
  archBloomSvg += `<path d="${archShellL}" fill="none" stroke="url(#archGradL)" stroke-width="9" stroke-linecap="round" opacity="${p.bloomArchOp * 0.85}" filter="url(#gBlur7)"/>`;

  // Individual swirling filaments in the upper warped arch (24 stratified ribbons, gracefully rounded)
  for (let i = 0; i < 24; i += 1) {
    const t = i / 23;
    const rx = 54 + t * 38 + (rnd() - 0.5) * 2.0;
    const ry = 54 + Math.pow(t, 1.06) * 52 + (rnd() - 0.5) * 2.4;
    const flareX = 42 + t * 70 + (rnd() - 0.5) * 8;
    const flareY = 1 + t * 2;
    const d = warpedArchPath(HERO_CX, HERO_CY + 1, rx, ry, -1, flareX, flareY, 44);
    const w = t < 0.25 ? 2.1 - t * 2.5 : (1.1 + rnd() * 2.3) * (1 - t * 0.3);
    const op = t < 0.3 ? 0.84 - t * 0.36 : Math.max(0.14, 0.7 - t * 0.54) * (0.65 + rnd() * 0.42);
    const dash = i % 3 === 0 ? '' : ` stroke-dasharray="${f(42 + rnd() * 110, 0)} ${f(16 + rnd() * 52, 0)} ${f(22 + rnd() * 72, 0)} ${f(16 + rnd() * 44, 0)}"`;
    const cls = i % 4 === 0 ? ' class="plasma slow"' : i % 4 === 2 ? ' class="plasma"' : '';
    const stroke = t < 0.24 ? 'url(#archHotU)' : 'url(#archGradU)';
    archUpperSvg += `<path${cls} d="${d}" fill="none" stroke="${stroke}" stroke-width="${f(w)}" stroke-linecap="round" opacity="${f(op)}"${dash}/>`;
  }
  // Whisper-thin dark dust striations inside the upper arch to create authentic Interstellar banding
  for (let i = 0; i < 5; i += 1) {
    const t = 0.22 + i * 0.16;
    const d = warpedArchPath(HERO_CX, HERO_CY + 1, 54 + t * 38, 54 + t * 50, -1, 44 + t * 68, 1 + t * 2, 42);
    archUpperSvg += `<path d="${d}" fill="none" stroke="${p.dustLane}" stroke-width="${f(1.3 + i * 0.4)}" stroke-linecap="round" opacity="${f(p.dustLaneOp * 0.48)}" stroke-dasharray="${f(62 + rnd() * 88, 0)} ${f(24 + rnd() * 48, 0)}"/>`;
  }

  // Individual swirling filaments in the lower warped arch (16 tighter, dimmer ribbons)
  for (let i = 0; i < 16; i += 1) {
    const t = i / 15;
    const rx = 54 + t * 30 + (rnd() - 0.5) * 1.8;
    const ry = 54 + Math.pow(t, 1.05) * 29 + (rnd() - 0.5) * 1.8;
    const flareX = 36 + t * 60 + (rnd() - 0.5) * 8;
    const flareY = 1 + t * 2;
    const d = warpedArchPath(HERO_CX, HERO_CY + 1, rx, ry, 1, flareX, flareY, 42);
    const w = (1.1 + rnd() * 2.0) * (1 - t * 0.28);
    const op = Math.max(0.12, 0.72 - t * 0.5) * (0.65 + rnd() * 0.4);
    const dash = i % 3 === 0 ? '' : ` stroke-dasharray="${f(34 + rnd() * 82, 0)} ${f(18 + rnd() * 52, 0)} ${f(18 + rnd() * 48, 0)} ${f(20 + rnd() * 40, 0)}"`;
    const cls = i % 3 === 1 ? ' class="plasma slow"' : '';
    archLowerSvg += `<path${cls} d="${d}" fill="none" stroke="url(#archGradL)" stroke-width="${f(w)}" stroke-linecap="round" opacity="${f(op)}"${dash}/>`;
  }

  // Equatorial accretion disk: BACK half (behind shadow) and FRONT half (crossing over shadow!)
  let diskBackSvg = '';
  let diskFrontSvg = '';

  // Broad turbulent disk haze (back)
  diskBackSvg += `<path d="${ellipseArcPath(HERO_CX, HERO_CY + 2, 224, 34, 180, 360)}" fill="none" stroke="url(#diskDoppler)" stroke-width="26" opacity="${p.bloomDiskOp * 0.85}" filter="url(#gBlur14)"/>`;
  for (let i = 0; i < 16; i += 1) {
    const t = i / 15;
    const rx = 60 + t * 172 + (rnd() - 0.5) * 3.5;
    const ry = 9 + t * 30 + (rnd() - 0.5) * 1.2;
    const d = ellipseArcPath(HERO_CX, HERO_CY + 2, rx, ry, 180, 360, 34);
    const w = 1.2 + (1 - t) * 2.0 + rnd() * 1.2;
    const op = Math.max(0.1, (0.72 - t * 0.52) * (0.6 + rnd() * 0.42));
    const dash = ` stroke-dasharray="${f(32 + rnd() * 76, 0)} ${f(16 + rnd() * 44, 0)} ${f(24 + rnd() * 68, 0)} ${f(14 + rnd() * 40, 0)}"`;
    diskBackSvg += `<path class="plasma slow" d="${d}" fill="none" stroke="url(#diskDoppler)" stroke-width="${f(w)}" stroke-linecap="round" opacity="${f(op)}"${dash}/>`;
  }

  // Front half volumetric base envelope + soft hot glow (drawn IN FRONT of the black hole sphere!)
  diskFrontSvg += `<path d="${ellipseArcPath(HERO_CX, HERO_CY + 2, 214, 22, 0, 180)}" fill="none" stroke="url(#diskDoppler)" stroke-width="26" opacity="${p.bloomDiskOp * 1.05}" filter="url(#gBlur14)"/>`;
  diskFrontSvg += `<path d="${ellipseArcPath(HERO_CX, HERO_CY + 2, 204, 17, 0, 180)}" fill="none" stroke="url(#diskDoppler)" stroke-width="14" opacity="${p.bloomDiskOp * 1.38}" filter="url(#gBlur5)"/>`;
  // Dark translucent core band gives thickness & prevents it from looking like a flat glowing sticker
  diskFrontSvg += `<path d="${ellipseArcPath(HERO_CX, HERO_CY + 2, 162, 16, 8, 172)}" fill="none" stroke="${p.dustLane}" stroke-width="7.2" opacity="${p.dustLaneOp * 0.62}" filter="url(#gBlur3)"/>`;

  // 34 layered swirling front plasma filaments sweeping across the event horizon!
  for (let i = 0; i < 34; i += 1) {
    const t = i / 33;
    const rx = 60 + Math.pow(t, 1.05) * 176 + (rnd() - 0.5) * 3.0;
    const ry = 8.2 + Math.pow(t, 1.08) * 28 + (rnd() - 0.5) * 1.2;
    const sDeg = -2 + (rnd() - 0.5) * 10;
    const eDeg = 182 + (rnd() - 0.5) * 10;
    const d = ellipseArcPath(HERO_CX, HERO_CY + 2, rx, ry, Math.max(-6, sDeg), Math.min(186, eDeg), 38);
    const w = t < 0.2 ? 2.2 - t * 3.2 : 0.75 + rnd() * 2.2;
    const op = t < 0.24 ? 0.92 - t * 0.55 : Math.max(0.12, 0.84 - t * 0.66) * (0.55 + rnd() * 0.5);
    const isSolid = i % 5 === 0 || i < 4;
    const dash = isSolid ? '' : ` stroke-dasharray="${f(26 + rnd() * 104, 0)} ${f(12 + rnd() * 40, 0)} ${f(18 + rnd() * 64, 0)} ${f(12 + rnd() * 34, 0)}"`;
    const speedCls = t < 0.3 ? 'plasma fast' : t < 0.65 ? 'plasma' : 'plasma slow';
    const cls = isSolid && i > 3 ? '' : ` class="${speedCls}"`;
    const stroke = t < 0.18 ? 'url(#diskInnerHot)' : 'url(#diskDoppler)';
    diskFrontSvg += `<path${cls} d="${d}" fill="none" stroke="${stroke}" stroke-width="${f(w)}" stroke-linecap="round" opacity="${f(op)}"${dash}/>`;
  }

  // Dark dust-lane razor striations across the front accretion band (instant photorealism!)
  for (let i = 0; i < 6; i += 1) {
    const t = 0.2 + i * 0.14;
    const d = ellipseArcPath(HERO_CX, HERO_CY + 2, 66 + t * 164, 10.5 + t * 22, 6, 174, 36);
    diskFrontSvg += `<path d="${d}" fill="none" stroke="${p.dustLane}" stroke-width="${f(1.2 + rnd() * 1.3)}" stroke-linecap="round" opacity="${f(p.dustLaneOp * (0.52 + rnd() * 0.3))}" stroke-dasharray="${f(50 + rnd() * 90, 0)} ${f(22 + rnd() * 42, 0)}"/>`;
  }

  // Relativistic Doppler hot flare on approaching left wing
  diskFrontSvg += `<ellipse cx="${HERO_CX - 128}" cy="${HERO_CY + 4}" rx="72" ry="6.2" fill="url(#dopplerFlare)" filter="url(#gBlur5)" opacity="${p.name === 'dark' ? 0.94 : 0.8}"/>`;
  diskFrontSvg += `<ellipse cx="${HERO_CX - 110}" cy="${HERO_CY + 3}" rx="54" ry="2.8" fill="${p.flareHot}" filter="url(#gBlur2)" opacity="${p.name === 'dark' ? 0.88 : 0.68}"/>`;
  // Inner crisp cream edge skimming right across the bottom-front equator of the shadow
  diskFrontSvg += `<path d="${ellipseArcPath(HERO_CX, HERO_CY + 2, 106, 12, 18, 168, 30)}" fill="none" stroke="${p.filamentWhite}" stroke-width="1.3" opacity="${p.name === 'dark' ? 0.9 : 0.72}" filter="url(#gBlur1)"/>`;

  let css = `@keyframes pulse{0%{transform:scale(.55);opacity:.75}70%,100%{transform:scale(1.9);opacity:0}}@keyframes flow{to{stroke-dashoffset:-220}}@keyframes breathe{from{opacity:.82}to{opacity:1}}@keyframes glint{from{opacity:.55}to{opacity:.95}}${keyframes}`;
  for (let i = 0; i < HERO_RINGS; i += 1) {
    css += `.r${i}{animation:orb${i} ${ringT[i].toFixed(1)}s linear infinite}`;
  }
  css += '.beacon-ring{opacity:0;animation:pulse 2.8s cubic-bezier(.2,.6,.2,1) infinite}.beacon-ring.b{animation-delay:-1.4s}.plasma{animation:flow 22s linear infinite}.plasma.slow{animation-duration:36s}.plasma.fast{animation-duration:15s}.breathe{animation:breathe 9s ease-in-out infinite alternate}.glint{animation:glint 5.5s ease-in-out infinite alternate}';
  css += '@media (prefers-reduced-motion:reduce){.pt,.beacon-ring,.plasma,.breathe,.glint{animation:none!important}}';

  const total = formatNumber(stats.total);
  const active = formatNumber(stats.activeDays);
  const streak = formatNumber(stats.longestStreak);
  const desc = `Singularity hero for ${NAME}: ${total} yearly contributions across ${active} active days, longest streak ${streak} days.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 360" width="960" height="360" role="img" aria-labelledby="heroTitle heroDesc">
<title id="heroTitle">${escapeXml(`${NAME} — Singularity`)}</title>
<desc id="heroDesc">${escapeXml(desc)}</desc>
<defs>
<style>${css}</style>
<radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="${HERO_CX}" cy="${HERO_CY}" r="590"><stop offset="0" stop-color="${p.bg0}"/><stop offset="0.44" stop-color="${p.bg1}"/><stop offset="1" stop-color="${p.bg2}"/></radialGradient>
<radialGradient id="nebulaWarm" gradientUnits="userSpaceOnUse" cx="${HERO_CX - 46}" cy="${HERO_CY}" r="310"><stop offset="0" stop-color="${p.nebulaCore}" stop-opacity="${p.name === 'dark' ? 0.14 : 0.24}"/><stop offset="0.32" stop-color="${p.nebulaWarm}" stop-opacity="${p.name === 'dark' ? 0.14 : 0.22}"/><stop offset="0.65" stop-color="${p.nebulaWarm}" stop-opacity="${p.name === 'dark' ? 0.04 : 0.06}"/><stop offset="1" stop-color="${p.nebulaWarm}" stop-opacity="0"/></radialGradient>
<radialGradient id="nebulaCool" gradientUnits="userSpaceOnUse" cx="${HERO_CX + 120}" cy="${HERO_CY - 12}" r="185"><stop offset="0" stop-color="${p.nebulaCool}" stop-opacity="${p.name === 'dark' ? 0.065 : 0.055}"/><stop offset="1" stop-color="${p.nebulaCool}" stop-opacity="0"/></radialGradient>
<radialGradient id="shadowPlate" gradientUnits="userSpaceOnUse" cx="${HERO_CX}" cy="${HERO_CY}" r="88"><stop offset="0" stop-color="${p.shadow}" stop-opacity="${p.name === 'dark' ? 0.9 : 0.55}"/><stop offset="0.62" stop-color="${p.shadowEdge}" stop-opacity="${p.name === 'dark' ? 0.3 : 0.28}"/><stop offset="1" stop-color="${p.shadowEdge}" stop-opacity="0"/></radialGradient>
<linearGradient id="diskDoppler" gradientUnits="userSpaceOnUse" x1="${HERO_CX - 252}" y1="${HERO_CY}" x2="${HERO_CX + 266}" y2="${HERO_CY}">${heroStops(p.dopplerStops)}</linearGradient>
<linearGradient id="diskInnerHot" gradientUnits="userSpaceOnUse" x1="${HERO_CX - 140}" y1="${HERO_CY}" x2="${HERO_CX + 165}" y2="${HERO_CY}"><stop offset="0" stop-color="${p.photonHot}" stop-opacity="0.96"/><stop offset="0.3" stop-color="${p.photonWarm}" stop-opacity="0.92"/><stop offset="0.62" stop-color="${p.photonMid}" stop-opacity="0.72"/><stop offset="1" stop-color="${p.photonCool}" stop-opacity="0.22"/></linearGradient>
<linearGradient id="archGradU" gradientUnits="userSpaceOnUse" x1="${HERO_CX - 220}" y1="${HERO_CY - 40}" x2="${HERO_CX + 225}" y2="${HERO_CY - 40}">${heroStops(p.archStopsU)}</linearGradient>
<linearGradient id="archHotU" gradientUnits="userSpaceOnUse" x1="${HERO_CX - 135}" y1="${HERO_CY - 12}" x2="${HERO_CX + 135}" y2="${HERO_CY - 55}"><stop offset="0" stop-color="${p.photonHot}" stop-opacity="0.95"/><stop offset="0.36" stop-color="${p.photonWarm}" stop-opacity="0.9"/><stop offset="0.68" stop-color="${p.photonMid}" stop-opacity="0.68"/><stop offset="1" stop-color="${p.photonCool}" stop-opacity="0.1"/></linearGradient>
<linearGradient id="archGradL" gradientUnits="userSpaceOnUse" x1="${HERO_CX - 200}" y1="${HERO_CY + 30}" x2="${HERO_CX + 205}" y2="${HERO_CY + 30}">${heroStops(p.archStopsL)}</linearGradient>
<linearGradient id="photonRing" gradientUnits="userSpaceOnUse" x1="${HERO_CX - 54}" y1="${HERO_CY - 12}" x2="${HERO_CX + 56}" y2="${HERO_CY + 14}"><stop offset="0" stop-color="${p.photonHot}"/><stop offset="0.26" stop-color="${p.photonWarm}"/><stop offset="0.58" stop-color="${p.photonMid}"/><stop offset="0.88" stop-color="${p.photonCool}"/><stop offset="1" stop-color="${p.shadowEdge}"/></linearGradient>
<linearGradient id="cyanEdge" gradientUnits="userSpaceOnUse" x1="${HERO_CX + 20}" y1="${HERO_CY - 56}" x2="${HERO_CX + 58}" y2="${HERO_CY + 44}"><stop offset="0" stop-color="${p.cyanWhisper}" stop-opacity="0"/><stop offset="0.45" stop-color="${p.cyanWhisper}" stop-opacity="${p.cyanWhisperOp}"/><stop offset="0.72" stop-color="${p.cyanWhisper}" stop-opacity="${p.cyanWhisperOp * 1.4}"/><stop offset="1" stop-color="${p.cyanWhisper}" stop-opacity="0"/></linearGradient>
<radialGradient id="dopplerFlare" cx="0.32" cy="0.5" r="0.68"><stop offset="0" stop-color="${p.photonHot}" stop-opacity="0.95"/><stop offset="0.38" stop-color="${p.photonWarm}" stop-opacity="0.62"/><stop offset="0.72" stop-color="${p.nebulaWarm}" stop-opacity="0.2"/><stop offset="1" stop-color="${p.nebulaWarm}" stop-opacity="0"/></radialGradient>
<radialGradient id="period" cx="0.35" cy="0.35" r="0.7">${heroStops(p.period)}</radialGradient>
<filter id="gBlur14" x="340" y="10" width="640" height="340" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="gBlur7" x="370" y="25" width="600" height="310" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="gBlur5" x="390" y="40" width="560" height="280" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4.5"/></filter>
<filter id="gBlur3" x="400" y="50" width="540" height="260" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.6"/></filter>
<filter id="gBlur2" x="405" y="60" width="530" height="240" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.6"/></filter>
<filter id="gBlur1" x="410" y="70" width="520" height="220" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="0.9"/></filter>
<radialGradient id="gargFadeGrad" gradientUnits="userSpaceOnUse" cx="${HERO_CX}" cy="${HERO_CY}" r="256"><stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/><stop offset="0.72" stop-color="#FFFFFF" stop-opacity="1"/><stop offset="0.92" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>
<mask id="gargantuaFade" maskUnits="userSpaceOnUse" x="405" y="10" width="545" height="340">
  <ellipse cx="${HERO_CX}" cy="${HERO_CY}" rx="250" ry="158" fill="url(#gargFadeGrad)"/>
</mask>
<filter id="turbulentCorona" x="390" y="20" width="560" height="320" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.02 0.065" numOctaves="3" seed="14" result="noise"/>
  <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G"/>
</filter>
</defs>
<rect width="960" height="360" fill="url(#bg)"/>
<rect width="960" height="360" fill="url(#nebulaWarm)"/>
<rect width="960" height="360" fill="url(#nebulaCool)"/>
<g>${starSvg}</g>
<g>${orbitSvg}</g>
<g>${particleSvg}</g>
<g id="telem" fill="none" stroke="${p.telem}">
  <path d="M 886.5 22.4 A 256 256 0 0 1 886.5 337.6" stroke-width="0.7" stroke-opacity="${p.telemOp}"/>
  <path d="M 904.2 36.8 A 256 256 0 0 1 904.2 323.2" stroke-width="0.55" stroke-opacity="${p.telemOp * 0.45}" stroke-dasharray="1 7"/>
  <g stroke-width="0.75" stroke-opacity="${p.telemOp * 1.25}">
    <path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183"/>
    <path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(-36 ${HERO_CX} ${HERO_CY})"/>
    <path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(36 ${HERO_CX} ${HERO_CY})"/>
    <path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(-18 ${HERO_CX} ${HERO_CY})"/>
    <path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(18 ${HERO_CX} ${HERO_CY})"/>
  </g>
  <circle cx="886.5" cy="22.4" r="1.1" fill="${p.telem}" stroke="none" opacity="${p.telemOp * 1.25}"/>
  <circle cx="886.5" cy="337.6" r="1.1" fill="${p.telem}" stroke="none" opacity="${p.telemOp * 1.25}"/>
</g>
<g id="gargantua" transform="rotate(${HERO_TILT_DEG} ${HERO_CX} ${HERO_CY})" mask="url(#gargantuaFade)">
  <circle cx="${HERO_CX}" cy="${HERO_CY}" r="88" fill="url(#shadowPlate)"/>
  <g class="breathe" filter="url(#turbulentCorona)" opacity="${p.name === 'dark' ? 0.72 : 0.62}">
    ${archBloomSvg}
  </g>
  <g id="lensingBack">
    ${archUpperSvg}
    ${archLowerSvg}
  </g>
  <g id="diskBack">
    ${diskBackSvg}
  </g>
  <g id="eventHorizon">
    <circle cx="${HERO_CX}" cy="${HERO_CY}" r="${HERO_RS + 5.5}" fill="none" stroke="url(#photonRing)" stroke-width="4.5" opacity="${p.name === 'dark' ? 0.42 : 0.34}" filter="url(#gBlur5)"/>
    <circle cx="${HERO_CX}" cy="${HERO_CY}" r="${HERO_RS + 2.5}" fill="none" stroke="url(#photonRing)" stroke-width="2.1" opacity="0.88" filter="url(#gBlur1)"/>
    <circle cx="${HERO_CX}" cy="${HERO_CY}" r="${HERO_RS + 1.1}" fill="none" stroke="url(#photonRing)" stroke-width="0.95" opacity="0.95"/>
    <circle cx="${HERO_CX}" cy="${HERO_CY}" r="${HERO_RS}" fill="${p.shadow}"/>
    <circle cx="${HERO_CX}" cy="${HERO_CY}" r="${HERO_RS + 3.4}" fill="none" stroke="url(#cyanEdge)" stroke-width="1.2" filter="url(#gBlur1)"/>
    <path class="glint" d="${ellipseArcPath(HERO_CX, HERO_CY, HERO_RS + 1.1, HERO_RS + 1.1, 165, 290, 26)}" fill="none" stroke="${p.photonHot}" stroke-width="1.15" opacity="0.92" filter="url(#gBlur1)"/>
  </g>
  <g id="diskFront">
    ${diskFrontSvg}
  </g>
</g>
<g stroke="${p.telem}" stroke-width="1" fill="none" opacity="${p.telemOp * 1.35}">
  <path d="M 26 40 L 26 26 L 40 26"/><path d="M 920 26 L 934 26 L 934 40"/>
  <path d="M 26 320 L 26 334 L 40 334"/><path d="M 920 334 L 934 334 L 934 320"/>
</g>
<g transform="translate(60 74)">
  <circle class="beacon-ring" r="7.6" fill="none" stroke="${p.beacon}" stroke-width="1.2"/>
  <circle class="beacon-ring b" r="7.6" fill="none" stroke="${p.beacon}" stroke-width="1.2"/>
  <circle r="7.6" fill="none" stroke="${p.beacon}" stroke-width="1.2" opacity="0.7"/>
  <circle r="3.4" fill="${p.beacon}"/><circle r="1.5" fill="${p.beaconCore}"/>
</g>
<text x="80" y="78" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, 'DejaVu Sans Mono', monospace" font-size="10.5" letter-spacing="2" fill="${p.eyebrowRest}" textLength="230" lengthAdjust="spacing"><tspan fill="${p.eyebrowMain}">SINGULARITY</tspan> // EVENT HORIZON</text>
<g font-family="'Avenir Next', 'Futura', 'Century Gothic', 'Trebuchet MS', 'Segoe UI', 'Inter', 'DejaVu Sans', sans-serif" font-weight="800" fill="${p.title}">
  <text x="56" y="140" font-size="58" letter-spacing="-1.6" textLength="336" lengthAdjust="spacingAndGlyphs">RAGHVENDRA</text>
  <text x="56" y="198" font-size="58" letter-spacing="-1.6" textLength="182" lengthAdjust="spacingAndGlyphs">SINGH</text>
  <circle cx="251" cy="192.5" r="5.4" fill="url(#period)"/>
</g>
<text x="56" y="226" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="12.5" font-weight="500" letter-spacing="0.15" fill="${p.subtitle}" textLength="330" lengthAdjust="spacingAndGlyphs">${escapeXml(TAGLINE)}</text>
<path d="M 56 250 L 400 250" stroke="${p.divider}" stroke-width="1" opacity="${p.dividerOp}"/>
<path d="M 56 250 L 86 250" stroke="${p.dividerAccent}" stroke-width="1.4"/>
<g font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif">
  <text x="56" y="276" font-size="10" font-weight="500" letter-spacing="0.4" fill="${p.label}">Yearly Contributions</text>
  <text x="184" y="276" font-size="10" font-weight="500" letter-spacing="0.4" fill="${p.label}">Active Days</text>
  <text x="300" y="276" font-size="10" font-weight="500" letter-spacing="0.4" fill="${p.label}">Longest Streak</text>
  <g font-size="28" font-weight="700" fill="${p.value}" letter-spacing="-0.5">
    <text x="56" y="308">${total}</text><text x="184" y="308">${active}</text><text x="300" y="308">${streak}</text>
  </g>
  <path d="M 172 264 L 172 310 M 288 264 L 288 310" stroke="${p.divider}" stroke-width="0.7" opacity="${p.sepOp}"/>
</g>
</svg>`;
}

function languageColor(theme, name, index) {
  const map = LANGUAGE_COLORS[theme];
  return map[name] ?? map.fallback[index % map.fallback.length];
}

function opacityAnimation(keyTimes, values) {
  return `<animate attributeName="opacity" values="${values}" keyTimes="${keyTimes}" dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite"/>`;
}

function flashKeyframes(tStart, tEnd, cycles = 6) {
  const kt = [0, Math.max(0.0001, tStart - 0.0005)];
  const vals = ['0', '0'];
  const span = (tEnd - tStart) / cycles;
  for (let i = 0; i < cycles; i += 1) {
    kt.push(tStart + i * span);
    vals.push('1');
    kt.push(tStart + (i + 0.55) * span);
    vals.push('0');
  }
  kt.push(Math.min(0.998, tEnd + 0.0005));
  vals.push('0');
  kt.push(1);
  vals.push('0');
  for (let i = 1; i < kt.length; i += 1) {
    if (kt[i] <= kt[i - 1]) kt[i] = kt[i - 1] + 0.0002;
  }
  return { keyTimes: kt.map((value) => f(value, 4)).join(';'), values: vals.join(';') };
}

function ghostBodyMarkup(fill, stroke, eyeFill, pupilFill, mouthFill, wavy = false) {
  const mouth = wavy ? `<path d="M -3.2 2.2 Q -2.4 1.2 -1.6 2.2 T 0 2.2 T 1.6 2.2 T 3.2 2.2" fill="none" stroke="${mouthFill}" stroke-width="0.95" stroke-linecap="round"/>` : '';
  return `<path d="M -6 5 L -6 -1 A 6 6 0 0 1 6 -1 L 6 5 L 4 3 L 2 5 L 0 3 L -2 5 L -4 3 Z" fill="${fill}" stroke="${stroke}" stroke-width="0.7" stroke-linejoin="round"/><circle cx="-2.3" cy="-1.2" r="1.85" fill="${eyeFill}"/><circle cx="2.3" cy="-1.2" r="1.85" fill="${eyeFill}"/><circle cx="-1.9" cy="-1" r="0.82" fill="${pupilFill}"/><circle cx="2.7" cy="-1" r="0.82" fill="${pupilFill}"/>${mouth}`;
}

function miniGhost(cx, cy, color) {
  return `<g transform="translate(${f(cx)} ${f(cy)}) scale(0.78)"><path d="M -6 5 L -6 -1 A 6 6 0 0 1 6 -1 L 6 5 L 4 3 L 2 5 L 0 3 L -2 5 L -4 3 Z" fill="${color}"/><circle cx="-2.3" cy="-1.2" r="1.8" fill="#FFFDF7"/><circle cx="2.3" cy="-1.2" r="1.8" fill="#FFFDF7"/><circle cx="-1.9" cy="-1" r="0.8" fill="#121110"/><circle cx="2.7" cy="-1" r="0.8" fill="#121110"/></g>`;
}

function pathStringFromPoints(points) {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${f(point.x)} ${f(point.y)}`).join(' ');
}

function renderPacman(theme, data, stats) {
  const p = PAC_PALETTES[theme];
  const { weeks, numWeeks } = buildCalendarWeeks(data.days, data.today);
  const thresholds = computeLevelThresholds(data.days);

  // Exact unobstructed GitHub calendar layout inside double-line Pac-Man arcade frame
  const TILE = 12;
  const GAP = 3;
  const PITCH = TILE + GAP; // 15
  const GRID_W = numWeeks * PITCH - GAP;
  const GRID_X0 = Math.round(94 + (53 - numWeeks) * (PITCH / 2));
  const GRID_Y0 = 109;
  const GRID_H = 7 * PITCH - GAP; // 102
  const FRAME_X = 32;
  const FRAME_W = 896;
  const FRAME_Y = 78;
  const FRAME_H = 172;
  const TUNNEL_Y = GRID_Y0 + 3 * PITCH + TILE / 2; // centered on Wednesday row

  const cellXY = (r, c) => ({
    x: GRID_X0 + c * PITCH,
    y: GRID_Y0 + r * PITCH,
    cx: GRID_X0 + c * PITCH + TILE / 2,
    cy: GRID_Y0 + r * PITCH + TILE / 2,
  });

  // Flatten all in-window days and pick the top 4 real peak days as Power Pellets
  const allCells = [];
  for (const col of weeks) {
    for (const day of col) {
      day.level = day.inWindow ? contributionLevel(day.count, thresholds) : -1;
      allCells.push(day);
    }
  }
  const peakCandidates = allCells
    .filter((d) => d.inWindow && d.count > 0)
    .sort((a, b) => b.count - a.count || b.date.localeCompare(a.date));
  const powerDays = peakCandidates.slice(0, 4);
  const powerKeySet = new Set(powerDays.map((d) => `${d.r},${d.c}`));

  // Build month labels aligned to the exact first week column starting each month (exact GitHub behavior!)
  const monthLabels = [];
  for (let c = 0; c < numWeeks; c += 1) {
    const firstDay = weeks[c].find((d) => d.inWindow && d.date.endsWith('-01'));
    if (firstDay) {
      const m = parseIsoDay(firstDay.date).getUTCMonth();
      monthLabels.push({ col: c, label: MONTHS[m] });
    }
  }
  // Drop a colliding label only if two month starts sit within 1 column of each other
  const filteredMonths = [];
  for (let i = 0; i < monthLabels.length; i += 1) {
    const cur = monthLabels[i];
    const next = monthLabels[i + 1];
    if (next && next.col - cur.col < 2) continue;
    filteredMonths.push(cur);
  }
  const monthMarkup = filteredMonths
    .map(({ col, label }) => `<text x="${GRID_X0 + col * PITCH}" y="${GRID_Y0 - 9}" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.2" font-weight="600" letter-spacing="0.6" fill="${p.sub}">${label}</text>`)
    .join('');

  // GitHub-style weekday axis (MON / WED / FRI)
  const weekdayMarkup = [
    [1, 'MON'],
    [3, 'WED'],
    [5, 'FRI'],
  ]
    .map(([row, label]) => `<text x="${GRID_X0 - 9}" y="${cellXY(row, 0).cy + 2.8}" text-anchor="end" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.6" font-weight="600" letter-spacing="0.5" fill="${p.sub}">${label}</text>`)
    .join('');

  // Build a smooth, iconic Pac-Man arcade sweep path through the REAL contribution calendar!
  // Starts at the left warp tunnel -> sweeps row 3 across to the busiest cluster -> weaves cleanly across rows
  // visiting active months & triggering real power pellets -> exits right warp tunnel cleanly!
  const tunnelLeft = { x: FRAME_X + 6, y: TUNNEL_Y };
  const tunnelRight = { x: FRAME_X + FRAME_W - 6, y: TUNNEL_Y };

  // Dynamic sweep row order: row 3 (center) -> down to row 5 -> up through row 2/1 -> finish row 3 exit right
  const pacWaypoints = [
    tunnelLeft,
    cellXY(3, 0),
    cellXY(3, Math.floor(numWeeks * 0.42)),
    cellXY(1, Math.floor(numWeeks * 0.42)),
    cellXY(1, Math.floor(numWeeks * 0.62)),
    cellXY(5, Math.floor(numWeeks * 0.62)),
    cellXY(5, Math.min(numWeeks - 1, Math.floor(numWeeks * 0.84))),
    cellXY(0, Math.min(numWeeks - 1, Math.floor(numWeeks * 0.84))),
    cellXY(0, numWeeks - 1),
    cellXY(3, numWeeks - 1),
    tunnelRight,
  ];
  // Compute cumulative arc lengths so every cell's exact eat timestamp lines up with Pac-Man's position!
  const segLengths = [];
  let totalLen = 0;
  for (let i = 0; i < pacWaypoints.length - 1; i += 1) {
    const a = pacWaypoints[i];
    const b = pacWaypoints[i + 1];
    const ax = a.cx ?? a.x;
    const ay = a.cy ?? a.y;
    const bx = b.cx ?? b.x;
    const by = b.cy ?? b.y;
    const len = Math.hypot(bx - ax, by - ay);
    segLengths.push(len);
    totalLen += len;
  }
  const pacPoints = pacWaypoints.map((pt) => ({ x: pt.cx ?? pt.x, y: pt.cy ?? pt.y }));
  const pacPath = pathStringFromPoints(pacPoints);

  // Map every tile hit along the path to its exact normalized time t in [0, 1]
  const eatTimeByKey = new Map();
  let accLen = 0;
  for (let i = 0; i < pacPoints.length - 1; i += 1) {
    const a = pacPoints[i];
    const b = pacPoints[i + 1];
    const len = segLengths[i];
    const steps = Math.max(1, Math.ceil(len / (PITCH * 0.5)));
    for (let s = 0; s <= steps; s += 1) {
      const u = s / steps;
      const px = a.x + (b.x - a.x) * u;
      const py = a.y + (b.y - a.y) * u;
      const c = Math.round((px - GRID_X0 - TILE / 2) / PITCH);
      const r = Math.round((py - GRID_Y0 - TILE / 2) / PITCH);
      if (r >= 0 && r < 7 && c >= 0 && c < numWeeks) {
        const key = `${r},${c}`;
        const t = (accLen + len * u) / totalLen;
        if (!eatTimeByKey.has(key)) eatTimeByKey.set(key, t);
      }
    }
    accLen += len;
  }

  // Trigger power-up mode when Pac-Man crosses the first peak cluster (~t = 0.42..0.48)
  const powerCheckCols = powerDays.map((d) => eatTimeByKey.get(`${d.r},${d.c}`)).filter((t) => t !== undefined).sort((a, b) => a - b);
  const tPower = powerCheckCols.length ? Math.max(0.24, Math.min(0.52, powerCheckCols[0])) : 0.42;
  const tEat1 = Math.min(0.68, tPower + 0.14);
  const tEat2 = Math.min(0.79, tPower + 0.25);
  const tFrightEnd = Math.min(0.92, tPower + 0.4);
  const tFlashStart = tFrightEnd - 0.11;

  // Interpolate Pac-Man position at exact normalized time t (for ghost chase/eat intercepts)
  const pointAtT = (tTarget) => {
    const dTarget = tTarget * totalLen;
    let cur = 0;
    for (let i = 0; i < pacPoints.length - 1; i += 1) {
      const seg = segLengths[i];
      if (cur + seg >= dTarget) {
        const u = (dTarget - cur) / Math.max(1, seg);
        return {
          x: pacPoints[i].x + (pacPoints[i + 1].x - pacPoints[i].x) * u,
          y: pacPoints[i].y + (pacPoints[i + 1].y - pacPoints[i].y) * u,
        };
      }
      cur += seg;
    }
    return pacPoints[pacPoints.length - 1];
  };

  const eatPt1 = pointAtT(tEat1);
  const eatPt2 = pointAtT(tEat2);

  // Render ALL 365 real GitHub contribution tiles!
  // Static base layer stays faintly visible as eaten-tile outlines so even mid-animation the real graph shape persists.
  const tileOutlines = [];
  const liveTiles = [];
  const stillTiles = [];
  for (const day of allCells) {
    if (!day.inWindow) continue;
    const { x, y, cx, cy } = cellXY(day.r, day.c);
    const key = `${day.r},${day.c}`;
    const style = p.lvl[day.level];
    const isPower = powerKeySet.has(key);
    const eatT = eatTimeByKey.get(key);

    // Subtle recessed outline visible underneath when Pac-Man eats a tile
    tileOutlines.push(`<rect x="${x}" y="${y}" width="${TILE}" height="${TILE}" rx="2.6" fill="${p.eatenFill}" stroke="${day.level > 0 ? style.stroke : p.eatenStroke}" stroke-opacity="${day.level > 0 ? 0.35 : 0.4}" stroke-width="0.7"/>`);

    // Full vibrant real contribution tile markup
    let tileInner = '';
    if (day.level === 0) {
      // Quiet day: clean recessed cell + tiny faint Pac-Man dot
      tileInner = `<rect x="${x}" y="${y}" width="${TILE}" height="${TILE}" rx="2.6" fill="${style.fill}" stroke="${style.stroke}" stroke-width="0.65"/><circle cx="${cx}" cy="${cy}" r="0.95" fill="${p.quietDot}" opacity="0.45"/>`;
    } else if (isPower) {
      // Real peak contribution day -> Power Pellet glow tile! (exclusively on top 4 peak days)
      const delay = -f(((day.c * 0.37 + day.r * 0.61) % 1.6), 2);
      tileInner = `<g class="power-pellet" style="animation-delay:${delay}s"><rect x="${x - 1.2}" y="${y - 1.2}" width="${TILE + 2.4}" height="${TILE + 2.4}" rx="3.8" fill="${p.powerRing}" opacity="0.32"/><rect x="${x}" y="${y}" width="${TILE}" height="${TILE}" rx="2.6" fill="${style.fill}" stroke="${style.stroke}" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="2.7" fill="${p.powerCore}" opacity="0.95"/></g>`;
    } else {
      tileInner = `<rect x="${x}" y="${y}" width="${TILE}" height="${TILE}" rx="2.6" fill="${style.fill}" stroke="${style.stroke}" stroke-width="0.75"/>`;
    }

    stillTiles.push(tileInner);
    if (eatT !== undefined) {
      const t1 = Math.max(0.002, Math.min(0.915, eatT - 0.006));
      const t2 = Math.min(0.93, t1 + 0.012);
      const tRS = Math.max(0.945, t2 + 0.008);
      const tRE = Math.min(0.992, tRS + 0.036);
      liveTiles.push(`<g>${opacityAnimation(`0;${f(t1, 4)};${f(t2, 4)};${f(tRS, 4)};${f(tRE, 4)};1`, '1;1;0;0;1;1')}${tileInner}</g>`);
    } else {
      liveTiles.push(tileInner);
    }
  }

  // 4 Project Ghosts patrolling the real contribution calendar (no ghost pen box covering July!)
  const ghostColor = (project) => (theme === 'dark' ? project.ghostDark : project.ghostLight);
  const ghostConfigs = [
    {
      project: PROJECTS[0],
      stillPos: cellXY(1, Math.floor(numWeeks * 0.16)),
      route: [cellXY(1, Math.floor(numWeeks * 0.16)), cellXY(1, Math.floor(numWeeks * 0.36)), cellXY(3, Math.floor(numWeeks * 0.42)), eatPt1],
      returnPt: tunnelRight,
      eaten: true, tEat: tEat1, score: '+200', delay: 0.15,
    },
    {
      project: PROJECTS[1],
      stillPos: cellXY(5, Math.floor(numWeeks * 0.34)),
      route: [cellXY(5, Math.floor(numWeeks * 0.34)), cellXY(5, Math.floor(numWeeks * 0.62)), cellXY(4, Math.floor(numWeeks * 0.62)), eatPt2],
      returnPt: tunnelRight,
      eaten: true, tEat: tEat2, score: '+400', delay: 0.5,
    },
    {
      project: PROJECTS[2],
      stillPos: cellXY(2, Math.floor(numWeeks * 0.66)),
      route: [cellXY(2, Math.floor(numWeeks * 0.66)), cellXY(2, Math.floor(numWeeks * 0.5)), cellXY(4, Math.floor(numWeeks * 0.5)), cellXY(4, Math.floor(numWeeks * 0.74)), cellXY(2, Math.floor(numWeeks * 0.66))],
      eaten: false, delay: 0.85,
    },
    {
      project: PROJECTS[3],
      stillPos: cellXY(6, Math.floor(numWeeks * 0.88)),
      route: [cellXY(6, Math.floor(numWeeks * 0.88)), cellXY(6, Math.floor(numWeeks * 0.66)), cellXY(4, Math.floor(numWeeks * 0.66)), cellXY(4, Math.floor(numWeeks * 0.92)), cellXY(6, Math.floor(numWeeks * 0.88))],
      eaten: false, delay: 1.2,
    },
  ];
  const flash = flashKeyframes(tFlashStart, tFrightEnd, 6);

  const ghostMarkup = ghostConfigs.map((ghost) => {
    const pts = ghost.route.map((pt) => ({ x: pt.cx ?? pt.x, y: pt.cy ?? pt.y }));
    const pathD = pathStringFromPoints(pts);
    const color = ghostColor(ghost.project);
    let bodyOpacity = '';
    let normalAnim = '';
    let frightAnim = '';
    let flashMarkup = '';
    let eyesMarkup = '';
    let bodyMotion = '';

    if (ghost.eaten) {
      const tRespawn = Math.min(0.95, ghost.tEat + 0.08);
      bodyOpacity = opacityAnimation(`0;${f(ghost.tEat - 0.0005, 4)};${f(ghost.tEat, 4)};0.96;0.99;1`, '1;1;0;0;1;1');
      normalAnim = opacityAnimation(`0;${f(tPower - 0.0005, 4)};${f(tPower, 4)};0.96;1`, '1;1;0;0;1');
      frightAnim = opacityAnimation(`0;${f(tPower - 0.0005, 4)};${f(tPower, 4)};0.96;1`, '0;0;1;1;0');
      bodyMotion = `<animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" calcMode="linear" keyTimes="0;${f(ghost.tEat, 4)};1" keyPoints="0;1;1" path="${pathD}"/>`;
      const eyeD = pathStringFromPoints([pts[pts.length - 1], ghost.returnPt]);
      eyesMarkup = `<g class="ghost-eyes" opacity="0">
${opacityAnimation(`0;${f(ghost.tEat - 0.0005, 4)};${f(ghost.tEat, 4)};${f(tRespawn - 0.0005, 4)};${f(tRespawn, 4)};1`, '0;0;1;1;0;0')}
<circle cx="-2.4" cy="-1.2" r="2.2" fill="${p.frightEye}" stroke="${p.bg2}" stroke-width="0.45"/><circle cx="2.4" cy="-1.2" r="2.2" fill="${p.frightEye}" stroke="${p.bg2}" stroke-width="0.45"/><circle cx="-1.9" cy="-1" r="0.95" fill="${p.bg2}"/><circle cx="2.9" cy="-1" r="0.95" fill="${p.bg2}"/>
<animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" calcMode="linear" keyTimes="0;${f(ghost.tEat, 4)};${f(tRespawn, 4)};1" keyPoints="0;0;1;1" path="${eyeD}"/>
</g>`;
    } else {
      normalAnim = opacityAnimation(`0;${f(tPower - 0.0005, 4)};${f(tPower, 4)};${f(tFrightEnd - 0.0005, 4)};${f(tFrightEnd, 4)};1`, '1;1;0;0;1;1');
      frightAnim = opacityAnimation(`0;${f(tPower - 0.0005, 4)};${f(tPower, 4)};${f(tFrightEnd - 0.0005, 4)};${f(tFrightEnd, 4)};1`, '0;0;1;1;0;0');
      flashMarkup = `<g opacity="0">${opacityAnimation(flash.keyTimes, flash.values)}${ghostBodyMarkup(p.flash, p.flashStroke, p.flash, p.flashPupil, p.flashMouth, true)}</g>`;
      bodyMotion = `<animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" calcMode="linear" path="${pathD}"/>`;
    }

    return `<g class="ghost-body">
${bodyOpacity}
${bodyMotion}
<g class="ghost-bob" style="animation-delay:-${ghost.delay}s">
  <g transform="scale(1.02)">
    <ellipse cx="0" cy="4.4" rx="7" ry="2.1" fill="${color}" opacity="0.24" filter="url(#blur3)"/>
    <g class="ghost-normal" opacity="1">${normalAnim}${ghostBodyMarkup(color, p.bone, p.bone, p.bg2, p.bone, false)}</g>
    <g class="ghost-fright" opacity="0">${frightAnim}${ghostBodyMarkup(p.fright, p.frightStroke, p.frightEye, p.frightEye, p.frightMouth, true)}${flashMarkup}</g>
  </g>
</g>
</g>
${eyesMarkup}`;
  }).join('\n');

  const stillGhostMarkup = ghostConfigs.map((ghost) => {
    const color = ghostColor(ghost.project);
    return `<g transform="translate(${f(ghost.stillPos.cx)} ${f(ghost.stillPos.cy)})"><g transform="scale(1.02)"><ellipse cx="0" cy="4.4" rx="7" ry="2.1" fill="${color}" opacity="0.24"/><g>${ghostBodyMarkup(color, p.bone, p.bone, p.bg2, p.bone, false)}</g></g></g>`;
  }).join('');

  const stillPacmanPos = cellXY(3, 1);
  const stillPacmanMarkup = `<g transform="translate(${f(stillPacmanPos.cx)} ${f(stillPacmanPos.cy)})"><circle cx="0" cy="0" r="9.4" fill="${p.pacGlow}" opacity="0.32"/><path d="M 0 0 L 6.3 -3.35 A 7.1 7.1 0 1 0 6.3 3.35 Z" fill="${p.pacFill}" stroke="${p.pacStroke}" stroke-width="0.7" stroke-linejoin="round"/><circle cx="1.6" cy="-2.7" r="0.85" fill="${p.pacEye}"/></g>`;

  const popMarkup = ghostConfigs.filter((g) => g.eaten).map((ghost) => {
    const pt = ghost.route[ghost.route.length - 1];
    const tPopEnd = Math.min(0.97, ghost.tEat + 0.065);
    return `<g transform="translate(${f(pt.x)} ${f(pt.y - 12)})">
<g opacity="0">
${opacityAnimation(`0;${f(ghost.tEat - 0.0005, 4)};${f(ghost.tEat, 4)};${f(tPopEnd, 4)};${f(tPopEnd + 0.002, 4)};1`, '0;0;1;1;0;0')}
<animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -14;0 -17" keyTimes="0;${f(ghost.tEat, 4)};${f(ghost.tEat + 0.055, 4)};1" dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite"/>
<text x="0" y="0" text-anchor="middle" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="12.5" font-weight="800" letter-spacing="0.4" fill="${p.pop}" stroke="${p.popStroke}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${ghost.score}</text>
</g>
</g>`;
  }).join('');

  // GitHub-authentic intensity legend ("Less [0][1][2][3][4] More")
  const legStartX = GRID_X0 + GRID_W - 108;
  const legY = GRID_Y0 + GRID_H + 13;
  const legTiles = [0, 1, 2, 3, 4]
    .map((lvl, idx) => `<rect x="${legStartX + idx * 14}" y="${legY}" width="10" height="10" rx="2" fill="${p.lvl[lvl].fill}" stroke="${p.lvl[lvl].stroke}" stroke-width="0.65"/>`)
    .join('');

  // Double-line classic Pac-Man neon border with open left & right warp tunnels centered on WED row!
  const xL = FRAME_X;
  const xR = FRAME_X + FRAME_W;
  const yT = FRAME_Y;
  const yB = FRAME_Y + FRAME_H;
  const rC = 11;
  const gapTop = TUNNEL_Y - 12;
  const gapBot = TUNNEL_Y + 12;
  const mazeBorderD = [
    `M ${xL} ${gapTop} V ${yT + rC} Q ${xL} ${yT} ${xL + rC} ${yT} H ${xR - rC} Q ${xR} ${yT} ${xR} ${yT + rC} V ${gapTop}`,
    `M ${xR} ${gapBot} V ${yB - rC} Q ${xR} ${yB} ${xR - rC} ${yB} H ${xL + rC} Q ${xL} ${yB} ${xL} ${yB - rC} V ${gapBot}`,
  ].join(' ');

  // Top languages bonus bar
  const langList = data.languages.map((language, index) => ({ ...language, color: languageColor(theme, language.name, index) }));
  const langBarX = 508;
  const langBarY = 294;
  const langBarW = 404;
  const langBarH = 14;
  const langGap = 2;
  const langUsable = langBarW - langGap * (langList.length - 1);
  const cumulative = [0];
  langList.forEach((language) => cumulative.push(cumulative[cumulative.length - 1] + language.pct));
  const langSegments = langList.map((language, index) => {
    const x = langBarX + (langUsable * cumulative[index]) / 100 + index * langGap;
    const width = (langUsable * (cumulative[index + 1] - cumulative[index])) / 100;
    return `<rect x="${f(x)}" y="${langBarY}" width="${f(width)}" height="${langBarH}" rx="2.5" fill="${language.color}"/>`;
  }).join('');
  const langLegend = langList.map((language, index) => {
    const colW = langBarW / langList.length;
    const x = langBarX + index * colW;
    const label = language.name.length > 12 ? `${language.name.slice(0, 11)}…` : language.name;
    return `<rect x="${f(x)}" y="320" width="7" height="7" rx="1.5" fill="${language.color}"/><text x="${f(x + 11)}" y="327" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="8.4" font-weight="600" fill="${p.text}">${escapeXml(label)}</text><text x="${f(x + 11)}" y="340" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="9.2" font-weight="700" fill="${language.color}">${language.pct}%</text>`;
  }).join('');

  const ghostLegend = PROJECTS.filter((project) => project.ghost).map((project, index) => {
    const x = index % 2 === 0 ? 48 : 256;
    const y = index < 2 ? 308 : 344;
    const color = ghostColor(project);
    return `${miniGhost(x + 8, y - 2, color)}<text x="${x + 22}" y="${y + 2}" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="12.2" font-weight="700" fill="${p.legendText}">${escapeXml(project.ghost)}</text><text x="${x + 22}" y="${y + 14}" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.3" letter-spacing="0.45" fill="${p.legendSub}">${escapeXml(project.ghostRole)}</text>`;
  }).join('');

  const bestDate = stats.bestDay.date;
  const streakRange = stats.longestStreak > 0 ? `DAYS · ${formatRange(stats.streakStart, stats.streakEnd)}` : 'DAYS · NONE YET';
  const activePct = ((stats.activeDays / 365) * 100).toFixed(1);
  const total = formatNumber(stats.total);
  const startYr = parseIsoDay(data.days[0].date).getUTCFullYear();
  const endYr = parseIsoDay(bestDate).getUTCFullYear();
  const yearLabel = startYr === endYr ? `${endYr}` : `${startYr}–${String(endYr).slice(2)}`;
  const desc = `Pac-Man real GitHub contribution calendar for ${NAME}: ${total} contributions across ${stats.activeDays} active days, best day ${stats.bestCount} on ${shortDate(bestDate)}, longest streak ${stats.longestStreak} days.`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 384" width="960" height="384" role="img" aria-labelledby="pacTitle pacDesc">
<title id="pacTitle">${escapeXml(`${NAME} — Pac-Man Contribution Graph`)}</title>
<desc id="pacDesc">${escapeXml(desc)}</desc>
<defs>
<radialGradient id="pacBg" gradientUnits="userSpaceOnUse" cx="480" cy="145" r="570"><stop offset="0" stop-color="${p.bg0}"/><stop offset="0.56" stop-color="${p.bg1}"/><stop offset="1" stop-color="${p.bg2}"/></radialGradient>
<linearGradient id="hudBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.surfaceHi}"/><stop offset="1" stop-color="${p.hudFill}"/></linearGradient>
<linearGradient id="panelBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.surfaceHi}"/><stop offset="1" stop-color="${p.panelFill}"/></linearGradient>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="${p.scan}"/></pattern>
<filter id="borderGlow" filterUnits="userSpaceOnUse" x="18" y="64" width="924" height="202"><feGaussianBlur stdDeviation="2.8"/></filter>
<filter id="blur3" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.4"/></filter>
<filter id="pacGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<clipPath id="boardClip"><rect width="960" height="384"/></clipPath>
</defs>
<style>
text { text-rendering: geometricPrecision; }
.power-pellet { transform-box: fill-box; transform-origin: center; animation: powerPulse 1.6s ease-in-out infinite; }
.ghost-bob { animation: ghostBob 2.2s ease-in-out infinite; }
.still-layer { display: none; }
@keyframes powerPulse { 0%, 100% { opacity: 0.92; } 50% { opacity: 1; transform: scale(1.1); } }
@keyframes ghostBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.2px); } }
@media (prefers-reduced-motion: reduce) {
  .motion-layer { display: none; }
  .still-layer { display: inline; }
  .power-pellet, .ghost-bob { animation: none !important; }
}
</style>
<g clip-path="url(#boardClip)">
<rect width="960" height="384" fill="url(#pacBg)"/>
<rect width="960" height="384" fill="url(#scan)" opacity="${p.scanOp}"/>
<rect width="960" height="68" fill="url(#hudBg)"/>
<path d="M 0 68 H 960" stroke="${p.brass}" stroke-width="0.9" opacity="0.34"/>
<path d="M 0 67 H 960" stroke="${p.wallOuter}" stroke-width="0.5" opacity="0.35"/>
<g>
  <text x="32" y="23" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="9.2" font-weight="700" letter-spacing="1.7" fill="${p.amber}">1UP · SCORE</text>
  <text x="32" y="50" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="28" font-weight="800" letter-spacing="-0.7" fill="${p.text}">${total}</text>
  <text x="32" y="61" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" letter-spacing="1.2" fill="${p.sub}">CONTRIBUTIONS · 365 DAYS</text>
  <path d="M 220 15 V 58 M 414 15 V 58 M 596 15 V 58 M 784 15 V 58" stroke="${p.brass}" stroke-width="0.7" opacity="0.25"/>
  <text x="240" y="23" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.5" fill="${p.sub}">BEST DAY</text>
  <text x="240" y="50" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="26" font-weight="800" letter-spacing="-0.6" fill="${p.text}">${stats.bestCount}</text>
  <text x="240" y="61" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" letter-spacing="1.1" fill="${p.sub}">${shortDate(bestDate)} · ${weekdayShort(bestDate)}</text>
  <text x="434" y="23" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.5" fill="${p.sub}">STREAK</text>
  <text x="434" y="50" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="26" font-weight="800" letter-spacing="-0.6" fill="${p.text}">${stats.longestStreak}</text>
  <text x="434" y="61" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" letter-spacing="1.1" fill="${p.sub}">${streakRange}</text>
  <text x="616" y="23" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.5" fill="${p.sub}">ACTIVE DAYS</text>
  <text x="616" y="50" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="26" font-weight="800" letter-spacing="-0.6" fill="${p.text}">${stats.activeDays}</text>
  <text x="616" y="61" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" letter-spacing="1.1" fill="${p.sub}">${activePct}% OF 365</text>
  <text x="804" y="23" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.5" fill="${p.sub}">CALENDAR</text>
  <text x="804" y="50" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="26" font-weight="800" letter-spacing="-0.6" fill="${p.text}">${yearLabel}</text>
  <text x="804" y="61" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" letter-spacing="1.1" fill="${p.sub}">${numWeeks} × 7 · SUN → SAT</text>
</g>
<rect x="${FRAME_X}" y="${FRAME_Y}" width="${FRAME_W}" height="${FRAME_H}" rx="11" fill="${p.boardBg}"/>
<g class="arcade-frame">
  <path d="${mazeBorderD}" fill="none" stroke="${p.wallOuter}" stroke-width="5.6" stroke-linecap="round" opacity="0.34" filter="url(#borderGlow)"/>
  <path d="${mazeBorderD}" fill="none" stroke="${p.wallOuter}" stroke-width="4.2" stroke-linecap="round"/>
  <path d="${mazeBorderD}" fill="none" stroke="${p.wallGap}" stroke-width="2.3" stroke-linecap="round"/>
  <path d="${mazeBorderD}" fill="none" stroke="${p.wallInner}" stroke-width="0.95" stroke-linecap="round"/>
  <g fill="none" stroke="${p.amber}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.88">
    <path d="M ${xL + 2} ${TUNNEL_Y - 4} L ${xL - 3} ${TUNNEL_Y} L ${xL + 2} ${TUNNEL_Y + 4}"/>
    <path d="M ${xR - 2} ${TUNNEL_Y - 4} L ${xR + 3} ${TUNNEL_Y} L ${xR - 2} ${TUNNEL_Y + 4}"/>
  </g>
  <g fill="none" stroke="${p.brass}" stroke-width="0.65" opacity="0.45">
    <path d="M ${xL + 10} ${yT + 20} V ${yT + 10} H ${xL + 20}"/>
    <path d="M ${xR - 20} ${yT + 10} H ${xR - 10} V ${yT + 20}"/>
    <path d="M ${xL + 10} ${yB - 20} V ${yB - 10} H ${xL + 20}"/>
    <path d="M ${xR - 20} ${yB - 10} H ${xR - 10} V ${yB - 20}"/>
  </g>
</g>
<g>
  ${monthMarkup}
  ${weekdayMarkup}
  <circle cx="${GRID_X0 + 4}" cy="${legY + 5}" r="4" fill="${p.powerRing}" opacity="0.3"/>
  <circle cx="${GRID_X0 + 4}" cy="${legY + 5}" r="2.2" fill="${p.lvl[4].fill}" stroke="${p.lvl[4].stroke}" stroke-width="0.6"/>
  <circle cx="${GRID_X0 + 4}" cy="${legY + 5}" r="1.1" fill="${p.powerCore}"/>
  <text x="${GRID_X0 + 13}" y="${legY + 8}" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" font-weight="600" letter-spacing="0.85" fill="${p.sub}">POWER PELLET = TOP 4 PEAK DAYS · LIVE GITHUB CALENDAR</text>
  <text x="${legStartX - 8}" y="${legY + 8}" text-anchor="end" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" font-weight="600" fill="${p.sub}">Less</text>
  ${legTiles}
  <text x="${legStartX + 74}" y="${legY + 8}" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" font-weight="600" fill="${p.sub}">More</text>
</g>
<g class="motion-layer">
  <g class="tile-outlines">${tileOutlines.join('')}</g>
  <g class="live-tiles">${liveTiles.join('')}</g>
  <g class="ghosts">${ghostMarkup}</g>
  <g class="pacman" filter="url(#pacGlow)">
    <circle cx="0" cy="0" r="9.4" fill="${p.pacGlow}" opacity="0.32"/>
    <path d="M 0 0 L 6.3 -3.35 A 7.1 7.1 0 1 0 6.3 3.35 Z" fill="${p.pacFill}" stroke="${p.pacStroke}" stroke-width="0.7" stroke-linejoin="round">
      <animate attributeName="d" dur="0.36s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" values="M 0 0 L 6.3 -3.35 A 7.1 7.1 0 1 0 6.3 3.35 Z;M 0 0 L 7.05 -0.45 A 7.1 7.1 0 1 0 7.05 0.45 Z;M 0 0 L 6.3 -3.35 A 7.1 7.1 0 1 0 6.3 3.35 Z"/>
    </path>
    <circle cx="1.6" cy="-2.7" r="0.85" fill="${p.pacEye}"/>
    <animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" rotate="auto" path="${pacPath}"/>
  </g>
  <g class="score-pops">${popMarkup}</g>
</g>
<g class="still-layer">${stillTiles.join('')}${stillGhostMarkup}${stillPacmanMarkup}</g>
<rect x="32" y="262" width="896" height="114" rx="12" fill="url(#panelBg)" stroke="${p.panelStroke}" stroke-width="0.8" stroke-opacity="0.24"/>
<g>
  <text x="48" y="282" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.7" fill="${p.amber}">THE GHOSTS</text>
  <path d="M 148 279 H 474" stroke="${p.brass}" stroke-width="0.6" opacity="0.25"/>
  ${ghostLegend}
  <path d="M 488 274 V 364" stroke="${p.brass}" stroke-width="0.7" opacity="0.22"/>
  <text x="508" y="282" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.7" fill="${p.cyan}">BONUS ITEMS</text>
  <text x="912" y="282" text-anchor="end" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.2" letter-spacing="1" fill="${p.sub}">TOP LANGUAGES // BY BYTES</text>
  <g>${langSegments}</g>
  ${langLegend}
  <text x="508" y="357" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.1" letter-spacing="1" fill="${p.sub}" opacity="0.8">NORMALIZED SHARE · TOP 5 PUBLIC NON-FORK REPOS</text>
</g>
</g>
</svg>`;
}

function linkIcon(slug, color) {
  if (slug === 'portfolio') {
    return `<circle cx="19" cy="18" r="5.6" fill="none" stroke="${color}" stroke-width="1.35"/><ellipse cx="19" cy="18" rx="8" ry="2.5" transform="rotate(-24 19 18)" fill="none" stroke="${color}" stroke-width="1" opacity="0.85"/><circle cx="19" cy="18" r="1.7" fill="${color}"/>`;
  }
  if (slug === 'linkedin') {
    return `<rect x="12.5" y="11.5" width="13" height="13" rx="2.6" fill="none" stroke="${color}" stroke-width="1.35"/><circle cx="16.1" cy="15.3" r="1.05" fill="${color}"/><path d="M 16.1 17.6 V 21.4 M 19.1 21.4 V 18.9 C 19.1 17.5 21.8 17.4 21.8 19 V 21.4" fill="none" stroke="${color}" stroke-width="1.35" stroke-linecap="round"/>`;
  }
  if (slug === 'leetcode') {
    return `<path d="M 16.4 13.6 L 12.6 18 L 16.4 22.4 M 21.6 13.6 L 25.4 18 L 21.6 22.4" fill="none" stroke="${color}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M 19.8 13 L 18.2 23" fill="none" stroke="${color}" stroke-width="1.25" stroke-linecap="round" opacity="0.8"/>`;
  }
  if (slug === 'codeforces') {
    return `<rect x="12.5" y="18.2" width="3" height="6.2" rx="1" fill="${color}" opacity="0.72"/><rect x="17.5" y="13.2" width="3" height="11.2" rx="1" fill="${color}"/><rect x="22.5" y="16" width="3" height="8.4" rx="1" fill="${color}" opacity="0.85"/>`;
  }
  return `<rect x="12.2" y="12.8" width="13.6" height="10.4" rx="2" fill="none" stroke="${color}" stroke-width="1.35"/><path d="M 13.2 14 L 19 18.6 L 24.8 14" fill="none" stroke="${color}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function renderLinkCard(theme, link) {
  const p = CARD_PALETTES[theme];
  const accent = theme === 'dark' ? link.accentDark : link.accentLight;
  const w = link.width;
  const h = 36;
  const bgId = `linkBg-${link.slug}-${theme}`;
  const arrowX = w - 13;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${escapeXml(link.label)}">
<defs>
<linearGradient id="${bgId}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.bg0}"/><stop offset="1" stop-color="${p.bg1}"/></linearGradient>
</defs>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="7.5" fill="url(#${bgId})" stroke="${p.border}" stroke-opacity="${p.borderOp}" stroke-width="1"/>
<rect x="1" y="1" width="${w - 2}" height="1" rx="0.5" fill="${accent}" opacity="0.22"/>
${linkIcon(link.slug, accent)}
<text x="33" y="22.2" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="11.5" font-weight="600" letter-spacing="0.1" fill="${p.text}">${escapeXml(link.label)}</text>
<text x="${arrowX}" y="22" text-anchor="end" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="10.5" font-weight="600" fill="${accent}" opacity="0.9">↗</text>
</svg>`;
}

function renderProjectCard(theme, project) {
  const p = CARD_PALETTES[theme];
  const accent = theme === 'dark' ? project.accentDark : project.accentLight;
  const idBase = `${project.slug}-${theme}`;
  const pillW = project.pill === 'REPO' ? 50 : 48;
  const pillX = 440 - pillW;
  const pillTextX = pillX + pillW / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 118" width="460" height="118" role="img" aria-label="${escapeXml(`${project.name} — ${project.cardBlurb}`)}">
<defs>
<linearGradient id="cardBg-${idBase}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.bg0}"/><stop offset="1" stop-color="${p.bg1}"/></linearGradient>
<radialGradient id="cardGlow-${idBase}" gradientUnits="userSpaceOnUse" cx="28" cy="22" r="210"><stop offset="0" stop-color="${accent}" stop-opacity="${p.glowOp}"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
<clipPath id="cardClip-${idBase}"><rect x="0.5" y="0.5" width="459" height="117" rx="9.5"/></clipPath>
</defs>
<g clip-path="url(#cardClip-${idBase})">
<rect x="0.5" y="0.5" width="459" height="117" rx="9.5" fill="url(#cardBg-${idBase})"/>
<rect x="0" y="0" width="460" height="118" fill="url(#cardGlow-${idBase})"/>
<rect x="0" y="0" width="2" height="118" fill="${accent}"/>
</g>
<rect x="0.5" y="0.5" width="459" height="117" rx="9.5" fill="none" stroke="${p.border}" stroke-opacity="${p.borderOp}" stroke-width="1"/>
<text x="20" y="27" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="9.2" font-weight="700" letter-spacing="1.4" fill="${accent}">${escapeXml(project.id)}</text>
<rect x="${pillX}" y="13.5" width="${pillW}" height="19" rx="9.5" fill="${p.pillBg}" stroke="${accent}" stroke-opacity="${p.pillBorderOp}" stroke-width="0.9"/>
<text x="${pillTextX}" y="26.2" text-anchor="middle" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.2" font-weight="700" letter-spacing="0.8" fill="${accent}">${escapeXml(project.pill)} ↗</text>
<text x="20" y="52.5" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="19.5" font-weight="700" letter-spacing="-0.3" fill="${p.text}">${escapeXml(project.name)}</text>
<text x="20" y="73" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="11.2" font-weight="400" fill="${p.muted}">${escapeXml(project.cardBlurb)}</text>
<path d="M 20 88 H 440" stroke="${p.border}" stroke-width="0.8" stroke-opacity="${p.dividerOp}"/>
<circle cx="23.5" cy="102" r="2.5" fill="${accent}"/>
<text x="32" y="105.2" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="9.2" font-weight="500" letter-spacing="0.25" fill="${p.dim}">${escapeXml(project.stack)}</text>
</svg>`;
}

function renderTechChip(theme, tech) {
  const p = CARD_PALETTES[theme];
  const dot = theme === 'dark' ? tech.dark : tech.light;
  const h = 30;
  const w = Math.ceil(32 + tech.label.length * 7.2 + 8);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${escapeXml(tech.label)}">
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="5.5" fill="${p.chipBg}" stroke="${p.border}" stroke-opacity="${p.chipBorderOp}" stroke-width="1"/>
<circle cx="13" cy="15" r="4.6" fill="${dot}" opacity="0.16"/>
<circle cx="13" cy="15" r="2.5" fill="${dot}"/>
<text x="23" y="18.6" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="10.8" font-weight="600" letter-spacing="0.2" fill="${p.text}">${escapeXml(tech.label)}</text>
</svg>`;
}

function pictureLink(href, darkSrc, lightSrc, alt, attrs) {
  return `<a href="${href}"><picture><source media="(prefers-color-scheme: dark)" srcset="${darkSrc}"><source media="(prefers-color-scheme: light)" srcset="${lightSrc}"><img src="${lightSrc}" alt="${escapeXml(alt)}" ${attrs}></picture></a>`;
}

function buildReadme(data, stats) {
  const heroAlt = `${NAME} — Singularity hero: ${formatNumber(stats.total)} contributions across ${stats.activeDays} active days, longest streak ${stats.longestStreak} days`;
  const pacAlt = `${NAME} — Pac-Man contribution graph: ${formatNumber(stats.total)} contributions, ${stats.activeDays} active days, best day ${stats.bestCount} on ${shortDate(stats.bestDay.date)}, longest streak ${stats.longestStreak} days`;
  const linkRow = LINK_CARDS.map((link) => pictureLink(
    link.href,
    `assets/links/${link.slug}-dark.svg`,
    `assets/links/${link.slug}-light.svg`,
    link.label,
    `height="36"`,
  )).join('&nbsp;&nbsp;');
  const buildCardTag = (project) => pictureLink(
    project.url,
    `assets/cards/${project.slug}-dark.svg`,
    `assets/cards/${project.slug}-light.svg`,
    `${project.name} — ${project.cardBlurb}`,
    `width="48.5%"`,
  );
  const stackChips = TECH_STACK.map((tech) => `<picture><source media="(prefers-color-scheme: dark)" srcset="assets/stack/${tech.slug}-dark.svg"><source media="(prefers-color-scheme: light)" srcset="assets/stack/${tech.slug}-light.svg"><img src="assets/stack/${tech.slug}-light.svg" alt="${escapeXml(tech.label)}" height="30"></picture>`).join('&nbsp;');
  const lines = [
    `<p align="center">`,
    `  <picture>`,
    `    <source media="(prefers-color-scheme: dark)" srcset="assets/singularity-hero-dark.svg">`,
    `    <source media="(prefers-color-scheme: light)" srcset="assets/singularity-hero-light.svg">`,
    `    <img src="assets/singularity-hero-light.svg" alt="${escapeXml(heroAlt)}" width="100%">`,
    `  </picture>`,
    `</p>`,
    ``,
    `<p align="center">`,
    `  ${linkRow}`,
    `</p>`,
    ``,
    `> Building full-stack, AI & systems software with an editorial eye — fast UIs, sharp models, calm tools.<br>**Now building:** Pulse, KeyPulse & CodeForge.`,
    ``,
    `<p align="center">`,
    `  <picture>`,
    `    <source media="(prefers-color-scheme: dark)" srcset="assets/pacman-board-dark.svg">`,
    `    <source media="(prefers-color-scheme: light)" srcset="assets/pacman-board-light.svg">`,
    `    <img src="assets/pacman-board-light.svg" alt="${escapeXml(pacAlt)}" width="100%">`,
    `  </picture>`,
    `</p>`,
    ``,
    `### Featured Builds`,
    ``,
    `<p align="center">`,
    `  ${buildCardTag(PROJECTS[0])}&nbsp;&nbsp;${buildCardTag(PROJECTS[1])}`,
    `</p>`,
    `<p align="center">`,
    `  ${buildCardTag(PROJECTS[2])}&nbsp;&nbsp;${buildCardTag(PROJECTS[3])}`,
    `</p>`,
    `<p align="center">`,
    `  ${buildCardTag(PROJECTS[4])}`,
    `</p>`,
    ``,
    `### Tech Stack`,
    ``,
    `<p align="center">`,
    `  ${stackChips}`,
    `</p>`,
    ``,
    `<p align="center"><sub>Profile telemetry refreshes daily from live GitHub data.</sub></p>`,
    ``,
  ];
  return lines.join('\n');
}

async function main() {
  const data = await fetchGitHubData();
  const stats = computeStats(data.days);
  stats.days = data.days;
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const assetsDir = path.join(root, 'assets');
  const linksDir = path.join(assetsDir, 'links');
  const cardsDir = path.join(assetsDir, 'cards');
  const stackDir = path.join(assetsDir, 'stack');
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.mkdirSync(linksDir, { recursive: true });
  fs.mkdirSync(cardsDir, { recursive: true });
  fs.mkdirSync(stackDir, { recursive: true });
  const outputs = {
    'singularity-hero-dark.svg': renderHero('dark', stats),
    'singularity-hero-light.svg': renderHero('light', stats),
    'pacman-board-dark.svg': renderPacman('dark', data, stats),
    'pacman-board-light.svg': renderPacman('light', data, stats),
  };
  for (const [filename, contents] of Object.entries(outputs)) {
    fs.writeFileSync(path.join(assetsDir, filename), contents);
  }
  for (const link of LINK_CARDS) {
    fs.writeFileSync(path.join(linksDir, `${link.slug}-dark.svg`), renderLinkCard('dark', link));
    fs.writeFileSync(path.join(linksDir, `${link.slug}-light.svg`), renderLinkCard('light', link));
  }
  for (const project of PROJECTS) {
    fs.writeFileSync(path.join(cardsDir, `${project.slug}-dark.svg`), renderProjectCard('dark', project));
    fs.writeFileSync(path.join(cardsDir, `${project.slug}-light.svg`), renderProjectCard('light', project));
  }
  for (const tech of TECH_STACK) {
    fs.writeFileSync(path.join(stackDir, `${tech.slug}-dark.svg`), renderTechChip('dark', tech));
    fs.writeFileSync(path.join(stackDir, `${tech.slug}-light.svg`), renderTechChip('light', tech));
  }
  fs.writeFileSync(path.join(root, 'README.md'), buildReadme(data, stats));
  console.log(`Generated profile assets from ${data.source} data: ${stats.total} contributions, ${stats.activeDays} active days, ${stats.longestStreak}-day streak.`);
}

main().catch((error) => {
  console.error(error.stack || error.message || String(error));
  process.exit(1);
});
