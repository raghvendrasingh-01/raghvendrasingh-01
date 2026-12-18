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
  { id: 'MSN-01', name: 'Pulse', repo: 'https://github.com/raghvendrasingh-01/pulse', live: 'https://pulse-one-cyan.vercel.app/', blurb: 'AI Chief of Staff with Deadline Radar and calendar bin-packing.', stack: 'Next.js 16 · FastAPI · Supabase · Clerk', ghost: 'Pulse', ghostRole: 'AI CHIEF OF STAFF', ghostDark: '#FF5A36', ghostLight: '#D9431E' },
  { id: 'MSN-02', name: 'KeyPulse', repo: 'https://github.com/raghvendrasingh-01/typing-speed-test', live: 'https://typing-speed-test-gilt-omega.vercel.app/', blurb: 'Editorial adaptive typing studio with 7 console inks and Web Audio switches.', stack: 'React 18 · TypeScript · Motion · Web Audio', ghost: 'KeyPulse', ghostRole: 'ADAPTIVE TYPING STUDIO', ghostDark: '#00CEA8', ghostLight: '#008B72' },
  { id: 'MSN-03', name: 'CodeForge', repo: 'https://github.com/raghvendrasingh-01/CodeForge', live: '', blurb: 'Vim-inspired modal terminal text editor in modern C++17.', stack: 'C++17 · POSIX Terminal · Systems', ghost: 'CodeForge', ghostRole: 'C++17 TERMINAL EDITOR', ghostDark: '#E8B86D', ghostLight: '#A86F1F' },
  { id: 'MSN-04', name: 'Resume AI', repo: 'https://github.com/raghvendrasingh-01/resume-screening-system', live: 'https://resume-screening-system-omega.vercel.app/', blurb: 'Semantic NLP matcher and multi-model RAG career coach.', stack: 'FastAPI · sentence-transformers · OpenRouter · React', ghost: 'Resume AI', ghostRole: 'RAG CAREER COACH', ghostDark: '#FF5C8A', ghostLight: '#C63B68' },
  { id: 'MSN-05', name: '3D Spatial Portfolio', repo: 'https://github.com/raghvendrasingh-01/raghvendrasingh-01.github.io', live: 'https://raghvendrasingh-01.github.io/', blurb: 'Interactive 3D Desktop OS, WebGL paper-crumple stages and Black/White Hole tunnel.', stack: 'Three.js · React Three Fiber · TypeScript', ghost: '', ghostRole: '', ghostDark: '', ghostLight: '' },
];
const DAY_MS = 86400000;
const CELL = 16;
const MAZE_X0 = 64;
const MAZE_Y0 = 90;
const MAZE_COLS = 52;
const MAZE_ROWS = 7;
const PAC_LOOP_SECONDS = 28;
const GOLDEN_ANGLE = 137.508;
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const HERO_CX = 684;
const HERO_CY = 180;
const HERO_RINGS = 12;
const HERO_R0 = 140;
const HERO_RSTEP = 10;
const HERO_TILT = (-16 * Math.PI) / 180;
const HERO_ASPECT = 0.44;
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
    bg0: '#141211', bg1: '#0D0C0D', bg2: '#09090B',
    warm: '#FF7A1A', cyan: '#00CEA8', bone: '#F5F0E6', muted: '#B8B0A4', amber: '#FF7A1A', brass: '#E8B86D', photon: '#FFF6E5',
    starCols: ['#F5F0E6', '#F5F0E6', '#FFE2BD', '#00CEA8'], starOp: [0.18, 0.68],
    sparkle: '#FFF6E5',
    orbitStroke: '#E8B86D', orbitOp: [0.14, 0.074],
    p0: { r: 0.7, fill: '#6F6A62', op: 0.45 }, p1: { r: 0.95, fill: '#E8B86D', op: 0.72 }, p2: { r: 1.25, fill: '#FF9A45', op: 0.88 }, p3: { r: 1.65, fill: '#FFD9A8', op: 0.95, halo: '#FF9A45', hop: 0.1 }, p4: { r: 2.15, fill: '#FFF6E5', op: 1, halo: '#FFB35C', hop: 0.15 },
    telem: '#E8B86D', telemOp: 0.4,
    arcU: { stops: [[0, '#FFFFFF'], [0.06, '#FFF6E5'], [0.16, '#FFE3B8'], [0.28, '#FFB35C'], [0.4, '#FF8A2A'], [0.52, '#FF7A1A'], [0.65, '#C9500B'], [0.78, '#933A0D'], [0.9, '#632B0C'], [1, '#3F1C08']] },
    arcL: { stops: [[0, '#FFF6E5'], [0.1, '#FFE9C8'], [0.22, '#FFB35C'], [0.38, '#FF7A1A'], [0.56, '#D95B00'], [0.74, '#8F3A0D'], [0.88, '#642D0C'], [1, '#43200A']] },
    arcHot: { stops: [[0, '#FFFFFF'], [0.3, '#FFF6E5'], [0.65, '#FFD08A', 0.8], [1, '#FF9A45', 0]] },
    arcHotL: { stops: [[0, '#FFF6E5'], [0.4, '#FFE3B8'], [1, '#FF9A45', 0]] },
    arcBloomOp: 0.65, arcLOp: 0.82,
    disk: { stops: [[0, '#FFF6E5'], [0.04, '#FFF1D6'], [0.1, '#FFD08A'], [0.2, '#FFA24A'], [0.32, '#FF7A1A'], [0.46, '#F06610'], [0.6, '#C24A09'], [0.74, '#9A3A0B'], [0.87, '#76300C'], [1, '#56250B']] },
    hot: { stops: [[0, '#FFFFFF'], [0.1, '#FFF6E5'], [0.26, '#FFD79A'], [0.42, '#FF9A3C'], [0.58, '#FF7A1A'], [0.78, '#E85F10', 0.65], [1, '#C24E08', 0]] },
    hotLeft: { stops: [[0, '#FFFFFF', 0.92], [0.22, '#FFF6E5', 0.85], [0.5, '#FFE3B8', 0.55], [0.78, '#FFB35C', 0.18], [1, '#FF9A3C', 0]] },
    hotLeftX2: 600,
    photon: { stops: [[0, '#FFFFFF'], [0.18, '#FFF6E5'], [0.42, '#FFE0B0'], [0.62, '#FF9A45'], [0.82, '#E8B86D'], [1, '#C98A45']] },
    photonW: 1.5, photonArc: '#FFFFFF',
    cyanRim: { stops: [[0, '#00CEA8', 0], [0.35, '#00CEA8', 0.12], [0.65, '#00CEA8', 0.55], [1, '#7FF3DC', 0.9]] },
    cyanArc: '#00CEA8',
    period: { stops: [[0, '#FFF6E5'], [0.35, '#FFC27A'], [0.7, '#FF7A1A'], [1, '#D95B00']] },
    bloomWideOp: 0.18, bloomMidOp: 0.32, bloomSoftOp: 0.52, diskEdge: '#E8B86D', diskEdgeOp: 0.3,
    streak1: '#FFF6E5', streak2: '#FFD08A', streak3: '#FFE9C8', streak4: '#C24E08', streak5: '#FFE3B8',
    brassTail: '#E8B86D', brassTailOp: 0.28,
    beacon: '#00CEA8', beaconCore: '#FF7A1A',
    title: '#F5F0E6', eyebrowMain: '#F5F0E6', eyebrowRest: '#B8B0A4', subtitle: '#B8B0A4', label: '#B8B0A4', value: '#F5F0E6',
    divider: '#E8B86D', dividerOp: 0.28, dividerAccent: '#FF7A1A', sepOp: 0.16,
    sparkleOp: 0.7,
    eventHorizon: '#000000',
    shadowGlowOp: 0.9,
  },
  light: {
    name: 'light',
    bg0: '#FBF8F3', bg1: '#F6F2EA', bg2: '#ECE6DA',
    warm: '#F2B37A', cyan: '#008B72', bone: '#121110', muted: '#5A534A', amber: '#D95B00', brass: '#A87A2E', photon: '#FFF6E5',
    starCols: ['#5A534A', '#5A534A', '#A87A2E', '#008B72'], starOp: [0.16, 0.42],
    sparkle: '#A87A2E',
    orbitStroke: '#A87A2E', orbitOp: [0.18, 0.09],
    p0: { r: 0.7, fill: '#C9C0B2', op: 0.55 }, p1: { r: 0.95, fill: '#A87A2E', op: 0.8 }, p2: { r: 1.25, fill: '#D95B00', op: 0.9 }, p3: { r: 1.65, fill: '#C24A00', op: 0.95, halo: '#F2A45C', hop: 0.28 }, p4: { r: 2.15, fill: '#A83A00', op: 1, halo: '#F2A45C', hop: 0.42 },
    telem: '#A87A2E', telemOp: 0.5,
    arcU: { stops: [[0, '#FFD9A8'], [0.08, '#F08A2E'], [0.2, '#D95B00'], [0.38, '#C24A00'], [0.55, '#D06A1E'], [0.72, '#B0762C'], [0.88, '#A87A2E'], [1, '#7E5B28']] },
    arcL: { stops: [[0, '#F7B46A'], [0.14, '#E0741E'], [0.36, '#D95B00'], [0.58, '#B86A24'], [0.82, '#A87A2E'], [1, '#86622A']] },
    arcHot: { stops: [[0, '#FFF6E5'], [0.35, '#FFE3B8'], [0.7, '#F5A24A', 0.7], [1, '#D95B00', 0]] },
    arcHotL: { stops: [[0, '#FFF6E5'], [0.45, '#FFE0B8'], [1, '#F29A4A', 0]] },
    arcBloomOp: 0.4, arcLOp: 0.72,
    disk: { stops: [[0, '#FFD9A8'], [0.04, '#F29A4A'], [0.1, '#D95B00'], [0.22, '#C24A00'], [0.34, '#D95B00'], [0.48, '#D07424'], [0.62, '#B67E32'], [0.78, '#A87A2E'], [0.9, '#94702C'], [1, '#7E5B28']] },
    hot: { stops: [[0, '#FFF6E5'], [0.08, '#FFD9A8'], [0.2, '#F29A4A'], [0.34, '#D95B00'], [0.52, '#C24A00', 0.75], [0.75, '#B66A20', 0.35], [1, '#A87A2E', 0]] },
    hotLeft: { stops: [[0, '#FFF6E5', 0.95], [0.25, '#FFE0B8', 0.85], [0.55, '#F5A24A', 0.45], [1, '#F29A4A', 0]] },
    hotLeftX2: 600,
    photon: { stops: [[0, '#B43F00'], [0.2, '#D95B00'], [0.5, '#E8721A'], [0.75, '#B06A28'], [1, '#A87A2E']] },
    photonW: 1.8, photonArc: '#FFF6E5',
    cyanRim: { stops: [[0, '#008B72', 0], [0.35, '#008B72', 0.1], [0.65, '#008B72', 0.5], [1, '#008B72', 0.85]] },
    cyanArc: '#008B72',
    period: { stops: [[0, '#F5A24A'], [0.45, '#D95B00'], [1, '#A84300']] },
    bloomWideOp: 0.3, bloomMidOp: 0.36, bloomSoftOp: 0.46, diskEdge: '#A87A2E', diskEdgeOp: 0.38,
    streak1: '#FFF6E5', streak2: '#FFE3B8', streak3: '#FFF6E5', streak4: '#9A3A0B', streak5: '#FFD9A8',
    brassTail: '#A87A2E', brassTailOp: 0.35,
    beacon: '#008B72', beaconCore: '#D95B00',
    title: '#121110', eyebrowMain: '#121110', eyebrowRest: '#5A534A', subtitle: '#5A534A', label: '#5A534A', value: '#121110',
    divider: '#A87A2E', dividerOp: 0.4, dividerAccent: '#D95B00', sepOp: 0.24,
    sparkleOp: 0.6,
    eventHorizon: '#0B0A09',
    shadowGlowOp: 0.9,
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
    if (i >= 321 && i <= 334 && count === 0) {
      count = 2;
    }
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

function buildMazeGrid() {
  const width = 26;
  const base = Array(width).fill('.');
  for (const c of [0, 5, 10, 15, 20, 25]) base[c] = '#';
  const left = [];
  left[0] = [...base];
  left[1] = Array(width).fill('#');
  for (const c of [2, 7, 12, 17, 22, 23, 24, 25]) left[1][c] = '.';
  left[2] = [...base];
  left[2][24] = 'P';
  left[2][25] = 'P';
  left[3] = Array(width).fill('.');
  left[3][24] = 'P';
  left[3][25] = 'P';
  left[4] = Array(width).fill('#');
  for (const c of [2, 7, 12, 17, 22]) left[4][c] = '.';
  left[4][24] = 'P';
  left[4][25] = 'P';
  left[5] = Array(width).fill('#');
  for (const c of [2, 7, 12, 17, 22]) left[5][c] = '.';
  left[6] = [...base];
  const grid = left.map((row) => [...row, ...row.slice().reverse()]);
  const seedPairs = [
    [[3, 23], [3, 28]],
    [[0, 1], [0, 50]],
    [[6, 4], [6, 47]],
  ];
  const random = mulberry32(hash32(`${USERNAME}|pacman-maze-v1`));
  const order = [0, 1, 2];
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (const index of order.slice(0, 2)) {
    for (const [r, c] of seedPairs[index]) grid[r][c] = '#';
  }
  return grid;
}

function cellKey(r, c) {
  return `${r},${c}`;
}

function cellCenter(r, c) {
  return {
    x: MAZE_X0 + c * CELL + CELL / 2,
    y: MAZE_Y0 + r * CELL + CELL / 2,
  };
}

function isCorridor(grid, r, c) {
  return r >= 0 && r < MAZE_ROWS && c >= 0 && c < MAZE_COLS && grid[r][c] === '.';
}

function gridDayMap(grid, days, today) {
  const weekday = today.getUTCDay();
  const gridEnd = addDays(today, 6 - weekday);
  const gridStart = addDays(gridEnd, -363);
  const byDate = new Map(days.map((day) => [day.date, day.count]));
  const cells = [];
  for (let r = 0; r < MAZE_ROWS; r += 1) {
    for (let c = 0; c < MAZE_COLS; c += 1) {
      const date = addDays(gridStart, c * 7 + r);
      const iso = isoDay(date);
      const isFuture = date.getTime() > today.getTime();
      const count = isFuture ? 0 : (byDate.get(iso) ?? 0);
      cells.push({ r, c, date: iso, weekday: r, count, kind: grid[r][c], isFuture });
    }
  }
  return { gridStart, gridEnd, cells, byDate };
}

function bfsPath(grid, start, goal) {
  const startKey = cellKey(start[0], start[1]);
  const goalKey = cellKey(goal[0], goal[1]);
  if (startKey === goalKey) return [start];
  const queue = [start];
  const previous = new Map([[startKey, null]]);
  const moves = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  for (let head = 0; head < queue.length; head += 1) {
    const [r, c] = queue[head];
    const neighbors = [];
    for (const [dr, dc] of moves) {
      const nr = r + dr;
      const nc = c + dc;
      if (isCorridor(grid, nr, nc)) neighbors.push([nr, nc]);
    }
    if (r === 3 && c === 0) neighbors.push([3, 51]);
    if (r === 3 && c === 51) neighbors.push([3, 0]);
    for (const next of neighbors) {
      const key = cellKey(next[0], next[1]);
      if (previous.has(key)) continue;
      previous.set(key, [r, c]);
      if (key === goalKey) {
        const pathCells = [next];
        let cursor = [r, c];
        while (cursor) {
          pathCells.push(cursor);
          cursor = previous.get(cellKey(cursor[0], cursor[1]));
        }
        pathCells.reverse();
        return pathCells;
      }
      queue.push(next);
    }
  }
  throw new Error(`No corridor path from ${startKey} to ${goalKey}`);
}

function chainWaypoints(grid, waypoints) {
  const result = [];
  for (let i = 0; i < waypoints.length - 1; i += 1) {
    const segment = bfsPath(grid, waypoints[i], waypoints[i + 1]);
    for (let j = i === 0 ? 0 : 1; j < segment.length; j += 1) {
      result.push(segment[j]);
    }
  }
  return result;
}

function buildPacmanCells(grid) {
  const waypoints = [
    [3, 51], [3, 49], [6, 49], [6, 50], [6, 49], [3, 49], [3, 40], [2, 40], [2, 38],
    [2, 37], [3, 37], [3, 34], [2, 34], [1, 34], [0, 34], [0, 33], [0, 34], [1, 34],
    [2, 34], [3, 34], [3, 29], [2, 29], [1, 29], [1, 22], [2, 22], [3, 22], [3, 0],
  ];
  return chainWaypoints(grid, waypoints);
}

function pathStringFromPoints(points) {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${f(point.x)} ${f(point.y)}`).join(' ');
}

function wallOutlinePath(grid) {
  const isWall = (r, c) => r >= 0 && r < MAZE_ROWS && c >= 0 && c < MAZE_COLS && grid[r][c] === '#';
  const edges = new Map();
  const addEdge = (x1, y1, x2, y2) => {
    const key = `${x1},${y1}`;
    if (!edges.has(key)) edges.set(key, []);
    edges.get(key).push([x2, y2]);
  };
  for (let r = 0; r < MAZE_ROWS; r += 1) {
    for (let c = 0; c < MAZE_COLS; c += 1) {
      if (grid[r][c] !== '#') continue;
      const x = MAZE_X0 + c * CELL;
      const y = MAZE_Y0 + r * CELL;
      if (!isWall(r - 1, c)) addEdge(x, y, x + CELL, y);
      if (!isWall(r, c + 1)) addEdge(x + CELL, y, x + CELL, y + CELL);
      if (!isWall(r + 1, c)) addEdge(x + CELL, y + CELL, x, y + CELL);
      if (!isWall(r, c - 1)) addEdge(x, y + CELL, x, y);
    }
  }
  const loops = [];
  while (edges.size) {
    const startKey = edges.keys().next().value;
    const start = startKey.split(',').map(Number);
    const points = [start];
    let current = start;
    for (let guard = 0; guard < 20000; guard += 1) {
      const key = `${current[0]},${current[1]}`;
      const list = edges.get(key);
      if (!list || !list.length) break;
      const next = list.pop();
      if (!list.length) edges.delete(key);
      points.push(next);
      current = next;
      if (current[0] === start[0] && current[1] === start[1]) break;
    }
    if (points.length > 2) loops.push(points);
  }
  return loops.map((points) => `${points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point[0]} ${point[1]}`).join(' ')} Z`).join(' ');
}

function polarPoint(cx, cy, radius, degrees) {
  const radians = (degrees * Math.PI) / 180;
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
}

function arcPath(cx, cy, radius, startDegrees, endDegrees) {
  const start = polarPoint(cx, cy, radius, startDegrees);
  const end = polarPoint(cx, cy, radius, endDegrees);
  const largeArc = Math.abs(endDegrees - startDegrees) > 180 ? 1 : 0;
  const sweep = endDegrees > startDegrees ? 1 : 0;
  return `M ${f(start.x)} ${f(start.y)} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${f(end.x)} ${f(end.y)}`;
}


function heroStops(stops) {
  return stops.map(([offset, color, opacity]) => `<stop offset="${offset}" stop-color="${color}"${opacity !== undefined ? ` stop-opacity="${opacity}"` : ''}/>`).join('');
}

function renderHero(theme, stats) {
  const p = HERO_PALETTES[theme];
  const rnd = mulberry32(0x5a17);
  const days = stats.days.map((day, index) => ({ i: index, c: day.count }));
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
    ringB.push(a * HERO_ASPECT);
    ringT.push(36 * Math.pow(a / HERO_R0, 1.5));
  }
  const point = (a, b, theta) => {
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
  let starSvg = '';
  for (let i = 0; i < HERO_RINGS; i += 1) {
    const a = ringA[i];
    const b = ringB[i];
    const duration = ringT[i];
    const opacity = p.orbitOp[0] + ((p.orbitOp[1] - p.orbitOp[0]) * i) / (HERO_RINGS - 1);
    orbitSvg += `<ellipse cx="${HERO_CX}" cy="${HERO_CY}" rx="${a}" ry="${b}" transform="rotate(-16 ${HERO_CX} ${HERO_CY})" fill="none" stroke="${p.orbitStroke}" stroke-opacity="${opacity.toFixed(3)}" stroke-width="0.6"/>`;
    const ring = rings[i];
    ring.forEach((day, j) => {
      const theta = (j / ring.length) * Math.PI * 2 + i * 0.27;
      const [x, y] = point(a, b, theta);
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
        halo = `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(radius * 2.2).toFixed(2)}" fill="${p.p3.halo}" opacity="${p.p3.hop}"/>`;
      } else {
        ({ r: radius, fill, op: particleOpacity } = p.p4);
        halo = `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(radius * 2.3).toFixed(2)}" fill="${p.p4.halo}" opacity="${p.p4.hop}"/>`;
      }
      const delay = -((theta / (Math.PI * 2)) * duration).toFixed(2);
      particleSvg += `${halo}<circle class="pt r${i}" cx="0" cy="0" r="${radius}" fill="${fill}" opacity="${particleOpacity}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)})" style="animation-delay:${delay}s"/>`;
    });
    let kf = '';
    const steps = 36;
    for (let k = 0; k <= steps; k += 1) {
      const theta = (k / steps) * Math.PI * 2;
      const [x, y] = point(a, b, theta);
      kf += `${((k / steps) * 100).toFixed(2)}%{transform:translate(${x.toFixed(2)}px,${y.toFixed(2)}px)}`;
    }
    keyframes += `@keyframes orb${i}{${kf}}`;
  }
  for (let i = 0; i < 140; i += 1) {
    const x = 18 + rnd() * 924;
    const y = 14 + rnd() * 332;
    if (x < 420 && y > 50 && y < 330) continue;
    const radius = 0.35 + Math.pow(rnd(), 2) * 1.1;
    const color = p.starCols[Math.floor(rnd() * p.starCols.length)];
    const opacity = p.starOp[0] + rnd() * (p.starOp[1] - p.starOp[0]);
    starSvg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${radius.toFixed(2)}" fill="${color}" opacity="${opacity.toFixed(2)}"/>`;
  }
  const sparkles = [[492, 64, 4.5], [886, 64, 3.6], [904, 302, 4.2], [460, 302, 3.2], [790, 42, 3], [520, 326, 2.8]];
  for (const [x, y, s] of sparkles) {
    starSvg += `<path d="M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z" fill="${p.sparkle}" opacity="${p.sparkleOp}"/>`;
  }
  let css = `@keyframes pulse{0%{transform:scale(.55);opacity:.75}70%,100%{transform:scale(1.9);opacity:0}}@keyframes flow{to{stroke-dashoffset:-140}}@keyframes breathe{from{opacity:.72}to{opacity:.95}}@keyframes glint{from{opacity:.6}to{opacity:.95}}${keyframes}`;
  for (let i = 0; i < HERO_RINGS; i += 1) {
    css += `.r${i}{animation:orb${i} ${ringT[i].toFixed(1)}s linear infinite}`;
  }
  css += '.beacon-ring{opacity:0;animation:pulse 2.8s cubic-bezier(.2,.6,.2,1) infinite}.beacon-ring.b{animation-delay:-1.4s}.plasma{animation:flow 24s linear infinite}.plasma.slow{animation-duration:34s}.plasma.fast{animation-duration:18s}.breathe{animation:breathe 11s ease-in-out infinite alternate}.glint{animation:glint 6.5s ease-in-out infinite alternate}';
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
<radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="684" cy="180" r="560"><stop offset="0" stop-color="${p.bg0}"/><stop offset="0.42" stop-color="${p.bg1}"/><stop offset="1" stop-color="${p.bg2}"/></radialGradient>
<radialGradient id="warm" gradientUnits="userSpaceOnUse" cx="630" cy="184" r="300"><stop offset="0" stop-color="${p.warm}" stop-opacity="${p.name === 'dark' ? 0.13 : 0.38}"/><stop offset="0.45" stop-color="${p.warm}" stop-opacity="${p.name === 'dark' ? 0.04 : 0.14}"/><stop offset="1" stop-color="${p.warm}" stop-opacity="0"/></radialGradient>
<radialGradient id="cyanwash" gradientUnits="userSpaceOnUse" cx="770" cy="172" r="190"><stop offset="0" stop-color="${p.cyan}" stop-opacity="${p.name === 'dark' ? 0.09 : 0.06}"/><stop offset="1" stop-color="${p.cyan}" stop-opacity="0"/></radialGradient>
<linearGradient id="arcU" gradientUnits="userSpaceOnUse" x1="588" y1="188" x2="780" y2="188">${heroStops(p.arcU.stops)}</linearGradient>
<linearGradient id="arcL" gradientUnits="userSpaceOnUse" x1="598" y1="184" x2="770" y2="184">${heroStops(p.arcL.stops)}</linearGradient>
<linearGradient id="arcHot" gradientUnits="userSpaceOnUse" x1="592" y1="188" x2="710" y2="90">${heroStops(p.arcHot.stops)}</linearGradient>
<linearGradient id="arcHotL" gradientUnits="userSpaceOnUse" x1="602" y1="184" x2="690" y2="256">${heroStops(p.arcHotL.stops)}</linearGradient>
<linearGradient id="disk" gradientUnits="userSpaceOnUse" x1="434" y1="188" x2="934" y2="188">${heroStops(p.disk.stops)}</linearGradient>
<linearGradient id="hot" gradientUnits="userSpaceOnUse" x1="450" y1="188" x2="820" y2="188">${heroStops(p.hot.stops)}</linearGradient>
<linearGradient id="hotLeft" gradientUnits="userSpaceOnUse" x1="464" y1="188" x2="${p.hotLeftX2}" y2="188">${heroStops(p.hotLeft.stops)}</linearGradient>
<linearGradient id="photon" gradientUnits="userSpaceOnUse" x1="624" y1="180" x2="744" y2="180">${heroStops(p.photon.stops)}</linearGradient>
<linearGradient id="cyanrim" gradientUnits="userSpaceOnUse" x1="610" y1="180" x2="758" y2="180">${heroStops(p.cyanRim.stops)}</linearGradient>
<radialGradient id="period" cx="0.35" cy="0.35" r="0.7">${heroStops(p.period.stops)}</radialGradient>
<filter id="b18" x="360" y="10" width="660" height="340" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="b12" x="540" y="40" width="300" height="290" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="b9" x="390" y="30" width="600" height="300" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="9"/></filter>
<filter id="b6" x="410" y="110" width="550" height="170" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b4" x="410" y="60" width="560" height="250" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="b3" x="420" y="120" width="540" height="150" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="b2" x="400" y="40" width="580" height="280" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="2.2"/></filter>
<filter id="b1" x="400" y="40" width="580" height="280" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1.1"/></filter>
</defs>
<rect width="960" height="360" fill="url(#bg)"/>
<rect width="960" height="360" fill="url(#warm)"/>
<rect width="960" height="360" fill="url(#cyanwash)"/>
<g>${starSvg}</g>
<g>${orbitSvg}</g>
<g>${particleSvg}</g>
<g id="telem" fill="none" stroke="${p.telem}">
<path d="M 886.5 22.4 A 256 256 0 0 1 886.5 337.6" stroke-width="0.8" stroke-opacity="${p.telemOp}"/>
<path d="M 904.2 36.8 A 256 256 0 0 1 904.2 323.2" stroke-width="0.6" stroke-opacity="${p.telemOp * 0.45}" stroke-dasharray="1 7"/>
<g stroke-width="0.8" stroke-opacity="${p.telemOp * 1.35}">
<path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183"/>
<path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(-36 684 180)"/>
<path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(36 684 180)"/>
<path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(-18 684 180)"/>
<path d="M 940 177 L 944 177 M 940 180 L 946 180 M 940 183 L 944 183" transform="rotate(18 684 180)"/>
</g>
<circle cx="886.5" cy="22.4" r="1.1" fill="${p.telem}" stroke="none" opacity="${p.telemOp * 1.35}"/>
<circle cx="886.5" cy="337.6" r="1.1" fill="${p.telem}" stroke="none" opacity="${p.telemOp * 1.35}"/>
</g>
<g id="lensing">
<path d="M 588 188 A 96 102 0 0 1 780 188 L 768 188 A 84 80 0 0 0 600 188 Z" fill="url(#arcU)" opacity="${p.arcBloomOp}" filter="url(#b12)"/>
<path d="M 598 184 A 86 90 0 0 0 770 184 L 758 184 A 74 72 0 0 1 610 184 Z" fill="url(#arcL)" opacity="${p.arcBloomOp * 0.7}" filter="url(#b12)"/>
<path d="M 588 188 A 96 102 0 0 1 780 188 L 768 188 A 84 80 0 0 0 600 188 Z" fill="url(#arcU)" filter="url(#b2)" opacity="0.95"/>
<path d="M 598 184 A 86 90 0 0 0 770 184 L 758 184 A 74 72 0 0 1 610 184 Z" fill="url(#arcL)" filter="url(#b2)" opacity="${p.arcLOp}"/>
<path d="M 592 188 A 92 98 0 0 1 684 90" fill="none" stroke="url(#arcHot)" stroke-width="2" filter="url(#b1)"/>
<path d="M 592 188 A 92 98 0 0 1 660 104" fill="none" stroke="${p.photon}" stroke-width="0.8" opacity="0.85"/>
<path d="M 602 184 A 82 86 0 0 0 626 245" fill="none" stroke="url(#arcHotL)" stroke-width="1.6" filter="url(#b1)"/>
<path class="plasma slow" d="M 596 188 A 90 92 0 0 1 772 188" fill="none" stroke="${p.streak5}" stroke-width="0.7" opacity="0.5" stroke-dasharray="54 96 20 72"/>
<path class="plasma slow" d="M 604 184 A 82 82 0 0 0 764 184" fill="none" stroke="${p.streak2}" stroke-width="0.6" opacity="0.4" stroke-dasharray="32 74 48 90"/>
<path d="M 684 86 A 96 102 0 0 1 780 188" fill="none" stroke="${p.brassTail}" stroke-width="0.8" opacity="0.4"/>
</g>
<circle cx="684" cy="180" r="56" fill="${p.eventHorizon}"/>
<circle cx="684" cy="180" r="63" fill="none" stroke="url(#cyanrim)" stroke-width="1.4" filter="url(#b2)" opacity="${p.shadowGlowOp}"/>
<path d="M 720.1 128.4 A 63 63 0 0 1 710.6 237.1" fill="none" stroke="${p.cyanArc}" stroke-width="0.8" opacity="0.75"/>
<circle cx="684" cy="180" r="58.4" fill="none" stroke="url(#photon)" stroke-width="${p.photonW}"/>
<path class="glint" d="M 626.5 169.9 A 58.4 58.4 0 0 1 694.1 122.5" fill="none" stroke="${p.photonArc}" stroke-width="1" opacity="0.9" filter="url(#b1)"/>
<g transform="rotate(-4 684 188)">
<g class="breathe">
<ellipse cx="684" cy="188" rx="264" ry="32" fill="url(#disk)" opacity="${p.bloomWideOp}" filter="url(#b18)"/>
<ellipse cx="684" cy="188" rx="256" ry="22" fill="url(#disk)" opacity="${p.bloomMidOp}" filter="url(#b9)"/>
</g>
<ellipse cx="684" cy="188" rx="252" ry="18" fill="url(#disk)" opacity="${p.bloomSoftOp}" filter="url(#b6)"/>
<ellipse cx="684" cy="188" rx="250" ry="16.5" fill="url(#disk)" opacity="0.6" filter="url(#b3)"/>
<ellipse cx="684" cy="188" rx="250" ry="16.5" fill="url(#disk)" opacity="0.95"/>
<ellipse cx="684" cy="188" rx="244" ry="8.5" fill="url(#hot)" opacity="0.92" filter="url(#b2)"/>
<ellipse cx="684" cy="188" rx="238" ry="4.6" fill="url(#hot)" opacity="0.88" filter="url(#b1)"/>
<ellipse cx="550" cy="188" rx="82" ry="5.8" fill="url(#hotLeft)" filter="url(#b3)"/>
<ellipse cx="866" cy="188" rx="62" ry="4" fill="${p.brassTail}" opacity="${p.brassTailOp}" filter="url(#b4)"/>
<ellipse cx="684" cy="188" rx="250" ry="16.5" fill="none" stroke="${p.diskEdge}" stroke-width="0.7" opacity="${p.diskEdgeOp}"/>
<path d="M 460 188 A 224 13 0 0 1 908 188" fill="none" stroke="${p.streak1}" stroke-width="0.9" opacity="0.5"/>
<path class="plasma fast" d="M 470 194 A 218 12 0 0 1 898 194" fill="none" stroke="${p.streak2}" stroke-width="0.7" opacity="0.48" stroke-dasharray="36 78 16 58"/>
<path class="plasma" d="M 486 182 A 200 8 0 0 1 884 182" fill="none" stroke="${p.streak3}" stroke-width="0.6" opacity="0.42" stroke-dasharray="20 54 44 86"/>
<path class="plasma slow" d="M 520 198 A 170 6 0 0 1 860 198" fill="none" stroke="${p.streak4}" stroke-width="0.8" opacity="0.38" stroke-dasharray="64 40 22 90"/>
<path class="plasma fast" d="M 600 184 A 128 10 0 0 1 806 184" fill="none" stroke="${p.streak5}" stroke-width="0.65" opacity="0.35" stroke-dasharray="14 42 28 66"/>
<path d="M 780 188 A 200 14 0 0 1 922 188" fill="none" stroke="${p.brassTail}" stroke-width="0.8" opacity="0.45"/>
</g>
<circle cx="684" cy="180" r="58.4" fill="none" stroke="url(#photon)" stroke-width="0.6" opacity="0.4" filter="url(#b1)"/>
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
<text x="56" y="226" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="12.5" font-weight="500" letter-spacing="0.15" fill="${p.subtitle}" textLength="330" lengthAdjust="spacingAndGlyphs">Full-Stack, AI &amp; Systems Engineer · IIIT Bhubaneswar</text>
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

const PAC_PALETTES = {
  dark: {
    bg0: '#11100F', bg1: '#0B0B0C', bg2: '#09090B',
    surface: '#121110', surfaceHi: '#181512', bone: '#F5F0E6', muted: '#B8B0A4', amber: '#FF7A1A', brass: '#E8B86D', cyan: '#00CEA8', photon: '#FFF6E5', rose: '#FF5C8A',
    wallFill0: '#1A1612', wallFill1: '#0E0D0C', wallGap: '#09090B', wallOuter: '#FF7A1A', wallInner: '#00CEA8',
    hudFill: '#121110', panelFill: '#101011', panelStroke: '#E8B86D', text: '#F5F0E6', sub: '#B8B0A4', dim: '#7C7267',
    pellet0: '#5F574E', pellet1: '#E8B86D', pellet2: '#FF9A3D', pellet3: '#FFD9A8', power: '#FFF6E5', powerHalo: '#FF7A1A',
    pacFill: '#FFD447', pacStroke: '#FFF3C4', pacEye: '#121110', pacGlow: '#FFB000',
    fright: '#17327F', frightStroke: '#00CEA8', frightEye: '#F5F0E6', frightMouth: '#F5F0E6', flash: '#F5F0E6', flashStroke: '#00CEA8', flashEye: '#17327F', flashMouth: '#17327F', flashPupil: '#17327F',
    pop: '#FFE9C8', popStroke: '#09090B',
    scan: '#FFFFFF', scanOp: 0.03,
    penFill: '#0B1220', penStroke: '#00CEA8', gate: '#FF7A1A',
    legendText: '#F5F0E6', legendSub: '#B8B0A4',
  },
  light: {
    bg0: '#F9F5EE', bg1: '#F6F2EA', bg2: '#F0E9DE',
    surface: '#ECE6DA', surfaceHi: '#F8F4EC', bone: '#121110', muted: '#5A534A', amber: '#D95B00', brass: '#9A6B22', cyan: '#008B72', photon: '#FFFDF7', rose: '#C63B68',
    wallFill0: '#F0E9DE', wallFill1: '#E3D9CA', wallGap: '#F6F2EA', wallOuter: '#D95B00', wallInner: '#008B72',
    hudFill: '#ECE6DA', panelFill: '#EFE9DE', panelStroke: '#9A6B22', text: '#121110', sub: '#5A534A', dim: '#8A8175',
    pellet0: '#B9AD9A', pellet1: '#9A6B22', pellet2: '#D95B00', pellet3: '#8A3B08', power: '#D95B00', powerHalo: '#F0A24A',
    pacFill: '#E39A12', pacStroke: '#121110', pacEye: '#121110', pacGlow: '#D95B00',
    fright: '#1E3A8A', frightStroke: '#008B72', frightEye: '#FFFDF7', frightMouth: '#FFFDF7', flash: '#FFFFFF', flashStroke: '#008B72', flashEye: '#1E3A8A', flashMouth: '#1E3A8A', flashPupil: '#1E3A8A',
    pop: '#D95B00', popStroke: '#F6F2EA',
    scan: '#121110', scanOp: 0.025,
    penFill: '#E6E0D5', penStroke: '#008B72', gate: '#D95B00',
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

function languageColor(theme, name, index) {
  const map = LANGUAGE_COLORS[theme];
  return map[name] ?? map.fallback[index % map.fallback.length];
}

function opacityAnimation(keyTimes, values) {
  return `<animate attributeName="opacity" values="${values}" keyTimes="${keyTimes}" dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite"/>`;
}

function flashKeyframes(tStart, tEnd, cycles = 5) {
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
  return `<path d="M -6 5 L -6 -1 A 6 6 0 0 1 6 -1 L 6 5 L 4 3 L 2 5 L 0 3 L -2 5 L -4 3 Z" fill="${fill}" stroke="${stroke}" stroke-width="0.75" stroke-linejoin="round"/><circle cx="-2.3" cy="-1.2" r="1.85" fill="${eyeFill}"/><circle cx="2.3" cy="-1.2" r="1.85" fill="${eyeFill}"/><circle cx="-1.9" cy="-1" r="0.82" fill="${pupilFill}"/><circle cx="2.7" cy="-1" r="0.82" fill="${pupilFill}"/>${mouth}`;
}

function miniGhost(cx, cy, color, p) {
  return `<g transform="translate(${f(cx)} ${f(cy)}) scale(0.78)"><path d="M -6 5 L -6 -1 A 6 6 0 0 1 6 -1 L 6 5 L 4 3 L 2 5 L 0 3 L -2 5 L -4 3 Z" fill="${color}"/><circle cx="-2.3" cy="-1.2" r="1.8" fill="#FFFDF7"/><circle cx="2.3" cy="-1.2" r="1.8" fill="#FFFDF7"/><circle cx="-1.9" cy="-1" r="0.8" fill="#121110"/><circle cx="2.7" cy="-1" r="0.8" fill="#121110"/></g>`;
}

function renderPacman(theme, data, stats) {
  const p = PAC_PALETTES[theme];
  const grid = buildMazeGrid();
  const { gridStart, gridEnd, cells } = gridDayMap(grid, data.days, data.today);
  const byRc = new Map(cells.map((cell) => [cellKey(cell.r, cell.c), cell]));
  const corridorCells = cells.filter((cell) => cell.kind === '.');
  const rankedCorridor = [...corridorCells].sort((a, b) => b.count - a.count || a.date.localeCompare(b.date) || a.c - b.c || a.r - b.r);
  const activeCorridor = rankedCorridor.filter((cell) => cell.count > 0);
  const powerCells = (activeCorridor.length ? activeCorridor : rankedCorridor).slice(0, 4);
  const powerKeys = new Set(powerCells.map((cell) => cellKey(cell.r, cell.c)));
  const pacCells = buildPacmanCells(grid);
  const pacPoints = pacCells.map(([r, c]) => cellCenter(r, c));
  const pacPath = pathStringFromPoints(pacPoints);
  const pathLength = pacCells.length - 1;
  const firstVisit = new Map();
  pacCells.forEach(([r, c], index) => {
    const key = cellKey(r, c);
    if (!firstVisit.has(key)) firstVisit.set(key, index);
  });
  const stepPower1 = firstVisit.get(cellKey(6, 50));
  const stepPower2 = firstVisit.get(cellKey(2, 38));
  const stepPower3 = firstVisit.get(cellKey(0, 33));
  const ghostOneKey = cellKey(4, 49);
  const ghostOneVisits = pacCells.map(([r, c], index) => (cellKey(r, c) === ghostOneKey ? index : -1)).filter((index) => index >= 0);
  const stepGhost1 = ghostOneVisits.find((index) => index > stepPower1);
  if ([stepPower1, stepGhost1, stepPower2, stepPower3].some((step) => step === undefined)) {
    throw new Error('Pac-Man path is missing a required choreography waypoint');
  }
  const tPower1 = stepPower1 / pathLength;
  const tEat1 = stepGhost1 / pathLength;
  const tPower2 = stepPower2 / pathLength;
  const tEat2 = stepPower2 / pathLength;
  const tPower3 = stepPower3 / pathLength;
  const tFrightEnd = Math.min(0.86, tPower3 + 0.24);
  const tFlashStart = tFrightEnd - 0.16;
  const eyeDur1 = 2.6 / PAC_LOOP_SECONDS;
  const eyeDur2 = 2.8 / PAC_LOOP_SECONDS;
  const tRespawn1 = tEat1 + eyeDur1;
  const tRespawn2 = tEat2 + eyeDur2;
  const penCenter = { x: MAZE_X0 + 26 * CELL, y: MAZE_Y0 + 3 * CELL + CELL / 2 };
  const penGate = { x: penCenter.x, y: MAZE_Y0 + 2 * CELL };
  const penExit = { x: penCenter.x, y: MAZE_Y0 + CELL + CELL / 2 };
  const ghostRoute = (slot, target) => {
    const bfs = bfsPath(grid, [1, 25], target);
    return [slot, penGate, penExit, ...bfs.map(([r, c]) => cellCenter(r, c))];
  };
  const ghostDefs = [
    { project: PROJECTS[0], target: [4, 49], slot: { x: 459, y: 150 }, eaten: true, tEat: tEat1, tRespawn: tRespawn1, tArrive: tEat1, score: '+200', delay: 0.2 },
    { project: PROJECTS[1], target: [2, 38], slot: { x: 473, y: 150 }, eaten: true, tEat: tEat2, tRespawn: tRespawn2, tArrive: tEat2, score: '+400', delay: 0.6 },
    { project: PROJECTS[2], target: [2, 47], slot: { x: 487, y: 150 }, eaten: false, tEat: null, tRespawn: null, tArrive: 0.21, score: '', delay: 0.4 },
    { project: PROJECTS[3], target: [0, 32], slot: { x: 501, y: 150 }, eaten: false, tEat: null, tRespawn: null, tArrive: 0.25, score: '', delay: 0.8 },
  ];
  const flash = flashKeyframes(tFlashStart, tFrightEnd, 7);
  const wallD = wallOutlinePath(grid);
  const ghostColor = (project) => (theme === 'dark' ? project.ghostDark : project.ghostLight);
  const ghostMarkup = ghostDefs.map((ghost, index) => {
    const route = ghostRoute(ghost.slot, ghost.target);
    const forward = pathStringFromPoints(route);
    const reverse = pathStringFromPoints([...route].reverse());
    const color = ghostColor(ghost.project);
    const bobDelay = -ghost.delay;
    let bodyOpacity = '';
    let normalAnim = '';
    let frightAnim = '';
    let flashMarkup = '';
    let eyesMarkup = '';
    if (ghost.eaten) {
      bodyOpacity = opacityAnimation(`0;${f(ghost.tEat - 0.0004, 4)};${f(ghost.tEat, 4)};1`, '1;1;0;0');
      normalAnim = opacityAnimation(`0;${f(tPower1 - 0.0004, 4)};${f(tPower1, 4)};1`, '1;1;0;0');
      frightAnim = opacityAnimation(`0;${f(tPower1 - 0.0004, 4)};${f(tPower1, 4)};1`, '0;0;1;1');
      eyesMarkup = `<g class="ghost-eyes" opacity="0">
${opacityAnimation(`0;${f(ghost.tEat - 0.0004, 4)};${f(ghost.tEat, 4)};${f(ghost.tRespawn - 0.0004, 4)};${f(ghost.tRespawn, 4)};1`, '0;0;1;1;0;0')}
<g transform="translate(0 0)">
<circle cx="-2.4" cy="-1.2" r="2.2" fill="${p.frightEye}" stroke="${p.bg2}" stroke-width="0.45"/><circle cx="2.4" cy="-1.2" r="2.2" fill="${p.frightEye}" stroke="${p.bg2}" stroke-width="0.45"/><circle cx="-2" cy="-1" r="0.95" fill="${p.bg2}"/><circle cx="2.8" cy="-1" r="0.95" fill="${p.bg2}"/>
</g>
<animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" calcMode="linear" keyTimes="0;${f(ghost.tEat, 4)};${f(ghost.tRespawn, 4)};1" keyPoints="0;0;1;1" path="${reverse}"/>
</g>`;
    } else {
      normalAnim = opacityAnimation(`0;${f(tPower1 - 0.0004, 4)};${f(tPower1, 4)};${f(tFrightEnd - 0.0004, 4)};${f(tFrightEnd, 4)};1`, '1;1;0;0;1;1');
      frightAnim = opacityAnimation(`0;${f(tPower1 - 0.0004, 4)};${f(tPower1, 4)};${f(tFrightEnd - 0.0004, 4)};${f(tFrightEnd, 4)};1`, '0;0;1;1;0;0');
      flashMarkup = `<g opacity="0">${opacityAnimation(flash.keyTimes, flash.values)}${ghostBodyMarkup(p.flash, p.flashStroke, p.flash, p.flashPupil, p.flashMouth, true)}</g>`;
    }
    const bodyMotion = ghost.eaten
      ? `<animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" calcMode="linear" keyTimes="0;${f(ghost.tEat, 4)};1" keyPoints="0;1;1" path="${forward}"/>`
      : `<animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" calcMode="linear" keyTimes="0;${f(ghost.tArrive, 4)};1" keyPoints="0;1;1" path="${forward}"/>`;
    return `<g class="ghost-body"${ghost.eaten ? ` opacity="1"` : ''}>
${bodyOpacity}
${bodyMotion}
<g class="ghost-bob" style="animation-delay:${bobDelay}s">
<g transform="scale(1.08)">
<ellipse cx="0" cy="4.6" rx="7.5" ry="2.4" fill="${color}" opacity="0.2" filter="url(#blur3)"/>
<g class="ghost-normal" opacity="1">${normalAnim}${ghostBodyMarkup(color, p.bg2, p.bone, p.bg2, p.bone, false)}</g>
<g class="ghost-fright" opacity="0">${frightAnim}${ghostBodyMarkup(p.fright, p.frightStroke, p.frightEye, p.frightEye, p.frightMouth, true)}${flashMarkup}</g>
</g>
</g>
</g>
${eyesMarkup}`;
  }).join('\n');
  const pelletMarkup = corridorCells.map((cell) => {
    const { x, y } = cellCenter(cell.r, cell.c);
    const key = cellKey(cell.r, cell.c);
    const hitIndex = firstVisit.get(key);
    let pelletAnim = '';
    if (hitIndex !== undefined) {
      const tHit = Math.min(0.98, hitIndex / pathLength);
      const t1 = Math.max(0.0008, Math.min(0.96, tHit - 0.0022));
      const t2 = Math.min(0.985, t1 + 0.004);
      pelletAnim = `<animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;${f(t1, 4)};${f(t2, 4)};0.995;1" dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite"/>`;
    }
    if (powerKeys.has(key)) {
      return `<g class="power-pellet" style="animation-delay:-${f(((cell.c * 0.37 + cell.r * 0.61) % 1.6), 2)}s" opacity="1">${pelletAnim}<circle cx="${x}" cy="${y}" r="7.4" fill="${p.powerHalo}" opacity="0.24"/><circle cx="${x}" cy="${y}" r="4.5" fill="${p.power}"/><circle cx="${x}" cy="${y}" r="6.2" fill="none" stroke="${p.powerHalo}" stroke-width="0.8" opacity="0.78"/></g>`;
    }
    let radius;
    let fill;
    let opacity = 1;
    let halo = '';
    if (cell.count >= 6) {
      radius = 3;
      fill = p.pellet3;
      halo = `<circle cx="${x}" cy="${y}" r="5.4" fill="${p.pellet2}" opacity="0.2"/>`;
    } else if (cell.count >= 3) {
      radius = 2.3;
      fill = p.pellet2;
    } else if (cell.count >= 1) {
      radius = 1.75;
      fill = p.pellet1;
    } else {
      radius = 1.15;
      fill = p.pellet0;
      opacity = 0.55;
    }
    return `<g>${pelletAnim}${halo}<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" opacity="${opacity}"/></g>`;
  }).join('');
  const popMarkup = ghostDefs.filter((ghost) => ghost.eaten).map((ghost) => {
    const { x, y } = cellCenter(ghost.target[0], ghost.target[1]);
    const tPopEnd = Math.min(0.98, ghost.tEat + 0.06);
    return `<g transform="translate(${x} ${y - 16})">
<g class="score-pop" opacity="0">
${opacityAnimation(`0;${f(ghost.tEat - 0.0004, 4)};${f(ghost.tEat, 4)};${f(tPopEnd, 4)};${f(tPopEnd + 0.002, 4)};1`, '0;0;1;1;0;0')}
<animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 -15;0 -18" keyTimes="0;${f(ghost.tEat, 4)};${f(ghost.tEat + 0.05, 4)};1" dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite"/>
<text x="0" y="0" text-anchor="middle" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="13" font-weight="800" letter-spacing="0.4" fill="${p.pop}" stroke="${p.popStroke}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${ghost.score}</text>
</g>
</g>`;
  }).join('');
  const stillPelletMarkup = pelletMarkup.replace(/<animate\b[^>]*\/>/g, '');
  const stillGhostMarkup = ghostDefs.map((ghost) => {
    const color = ghostColor(ghost.project);
    return `<g transform="translate(${ghost.slot.x} ${ghost.slot.y})"><g transform="scale(1.08)"><ellipse cx="0" cy="4.6" rx="7.5" ry="2.4" fill="${color}" opacity="0.2"/><g>${ghostBodyMarkup(color, p.bg2, p.bone, p.bg2, p.bone, false)}</g></g></g>`;
  }).join('');
  const stillPacmanMarkup = `<g transform="translate(${cellCenter(3, 51).x} ${cellCenter(3, 51).y}) rotate(180)"><circle cx="0" cy="0" r="9.8" fill="${p.pacGlow}" opacity="0.32"/><path d="M 0 0 L 6.53 -3.47 A 7.4 7.4 0 1 0 6.53 3.47 Z" fill="${p.pacFill}" stroke="${p.pacStroke}" stroke-width="0.75" stroke-linejoin="round"/><circle cx="1.8" cy="-2.8" r="0.88" fill="${p.pacEye}"/></g>`;
  const langList = data.languages.map((language, index) => ({ ...language, color: languageColor(theme, language.name, index) }));
  const langBarX = 508;
  const langBarY = 258;
  const langBarW = 404;
  const langBarH = 15;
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
    return `<rect x="${f(x)}" y="286" width="7" height="7" rx="1.5" fill="${language.color}"/><text x="${f(x + 11)}" y="293" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="8.4" font-weight="600" fill="${p.text}">${escapeXml(label)}</text><text x="${f(x + 11)}" y="306" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="9.2" font-weight="700" fill="${language.color}">${language.pct}%</text>`;
  }).join('');
  const ghostLegend = PROJECTS.filter((project) => project.ghost).map((project, index) => {
    const x = index % 2 === 0 ? 48 : 256;
    const y = index < 2 ? 272 : 310;
    const color = ghostColor(project);
    return `${miniGhost(x + 8, y - 2, color, p)}<text x="${x + 22}" y="${y + 2}" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="12.4" font-weight="700" fill="${p.legendText}">${escapeXml(project.ghost)}</text><text x="${x + 22}" y="${y + 14}" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" letter-spacing="0.45" fill="${p.legendSub}">${escapeXml(`${project.ghostRole}`)}</text>`;
  }).join('');
  const bestDate = stats.bestDay.date;
  const streakRange = stats.longestStreak > 0 ? `DAYS · ${formatRange(stats.streakStart, stats.streakEnd)}` : 'DAYS · NONE YET';
  const activePct = ((stats.activeDays / 365) * 100).toFixed(1);
  const total = formatNumber(stats.total);
  const year = parseIsoDay(bestDate).getUTCFullYear();
  const desc = `Pac-Man contribution maze for ${NAME}: ${total} contributions across ${stats.activeDays} active days, best day ${stats.bestCount} on ${shortDate(bestDate)}, longest streak ${stats.longestStreak} days.`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 350" width="960" height="350" role="img" aria-labelledby="pacTitle pacDesc">
<title id="pacTitle">${escapeXml(`${NAME} — Pac-Man Contribution Maze`)}</title>
<desc id="pacDesc">${escapeXml(desc)}</desc>
<defs>
<radialGradient id="pacBg" gradientUnits="userSpaceOnUse" cx="480" cy="140" r="560"><stop offset="0" stop-color="${p.bg0}"/><stop offset="0.55" stop-color="${p.bg1}"/><stop offset="1" stop-color="${p.bg2}"/></radialGradient>
<linearGradient id="hudBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.surfaceHi}"/><stop offset="1" stop-color="${p.hudFill}"/></linearGradient>
<linearGradient id="panelBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.surfaceHi}"/><stop offset="1" stop-color="${p.panelFill}"/></linearGradient>
<linearGradient id="wallFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.wallFill0}"/><stop offset="1" stop-color="${p.wallFill1}"/></linearGradient>
<linearGradient id="penFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${theme === 'dark' ? '#101B31' : '#F2EEE5'}"/><stop offset="1" stop-color="${p.penFill}"/></linearGradient>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="${p.scan}"/></pattern>
<filter id="wallGlow" filterUnits="userSpaceOnUse" x="42" y="70" width="876" height="152"><feGaussianBlur stdDeviation="2.7"/></filter>
<filter id="blur3" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.6"/></filter>
<filter id="pacGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<clipPath id="boardClip"><rect width="960" height="350"/></clipPath>
</defs>
<style>
text { text-rendering: geometricPrecision; }
.power-pellet { transform-box: fill-box; transform-origin: center; animation: powerPulse 1.5s ease-in-out infinite; }
.ghost-bob { animation: ghostBob 2.3s ease-in-out infinite; }
.still-layer { display: none; }
@keyframes powerPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }
@keyframes ghostBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-1.3px); } }
@media (prefers-reduced-motion: reduce) {
  .motion-layer { display: none; }
  .still-layer { display: inline; }
  .power-pellet, .ghost-bob { animation: none !important; }
}
</style>
<g clip-path="url(#boardClip)">
<rect width="960" height="350" fill="url(#pacBg)"/>
<rect width="960" height="350" fill="url(#scan)" opacity="${p.scanOp}"/>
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
<text x="804" y="23" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.5" fill="${p.sub}">YEAR</text>
<text x="804" y="50" font-family="'Avenir Next', 'Segoe UI', 'Helvetica Neue', 'Inter', 'DejaVu Sans', sans-serif" font-size="26" font-weight="800" letter-spacing="-0.6" fill="${p.text}">${year}</text>
<text x="804" y="61" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.4" letter-spacing="1.1" fill="${p.sub}">52 × 7 · SUN → SAT</text>
</g>
<rect x="50" y="78" width="860" height="136" rx="10" fill="none" stroke="${p.brass}" stroke-width="0.9" opacity="0.38"/>
<rect x="54" y="82" width="852" height="128" rx="7" fill="none" stroke="${p.brass}" stroke-width="0.5" opacity="0.16"/>
<g fill="none" stroke="${p.brass}" stroke-width="1" opacity="0.55">
<path d="M 50 90 V 78 H 62"/><path d="M 898 78 H 910 V 90"/>
<path d="M 50 202 V 214 H 62"/><path d="M 898 214 H 910 V 202"/>
</g>
<g fill="none" stroke="${p.amber}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.8">
<path d="M 57 142 L 53 146 L 57 150"/><path d="M 903 142 L 907 146 L 903 150"/>
</g>
<g class="walls">
<path d="${wallD}" fill="url(#wallFill)" fill-rule="evenodd"/>
<path d="${wallD}" fill="none" stroke="${p.wallOuter}" stroke-width="6" stroke-linejoin="round" opacity="0.42" filter="url(#wallGlow)"/>
<path d="${wallD}" fill="none" stroke="${p.wallOuter}" stroke-width="4.6" stroke-linejoin="round"/>
<path d="${wallD}" fill="none" stroke="${p.wallGap}" stroke-width="2.6" stroke-linejoin="round"/>
<path d="${wallD}" fill="none" stroke="${p.wallInner}" stroke-width="0.95" stroke-linejoin="round"/>
</g>
<g>
<rect x="${MAZE_X0 + 24 * CELL}" y="${MAZE_Y0 + 2 * CELL}" width="${4 * CELL}" height="${3 * CELL}" rx="5" fill="none" stroke="${p.wallOuter}" stroke-width="6" opacity="0.38" filter="url(#wallGlow)"/>
<rect x="${MAZE_X0 + 24 * CELL}" y="${MAZE_Y0 + 2 * CELL}" width="${4 * CELL}" height="${3 * CELL}" rx="5" fill="url(#penFill)" stroke="${p.wallOuter}" stroke-width="2.6"/>
<rect x="${MAZE_X0 + 24 * CELL + 2}" y="${MAZE_Y0 + 2 * CELL + 2}" width="${4 * CELL - 4}" height="${3 * CELL - 4}" rx="3.4" fill="none" stroke="${p.penStroke}" stroke-width="0.85"/>
<text x="${penCenter.x}" y="${MAZE_Y0 + 3 * CELL + 28}" text-anchor="middle" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="6.2" font-weight="600" letter-spacing="1.3" fill="${p.penStroke}" opacity="0.7">GHOST PEN</text>
<rect x="${penCenter.x - 16}" y="${MAZE_Y0 + 2 * CELL - 2.4}" width="32" height="4.8" rx="2.4" fill="${p.gate}" opacity="0.38" filter="url(#blur3)"/>
<rect x="${penCenter.x - 16}" y="${MAZE_Y0 + 2 * CELL - 2.1}" width="32" height="4.2" rx="2.1" fill="${p.gate}"/>
</g>
<g class="motion-layer">
<g class="pellets">${pelletMarkup}</g>
<g class="ghosts">${ghostMarkup}</g>
<g class="pacman" filter="url(#pacGlow)">
<circle cx="0" cy="0" r="9.8" fill="${p.pacGlow}" opacity="0.32"/>
<path d="M 0 0 L 6.53 -3.47 A 7.4 7.4 0 1 0 6.53 3.47 Z" fill="${p.pacFill}" stroke="${p.pacStroke}" stroke-width="0.75" stroke-linejoin="round">
<animate attributeName="d" dur="0.4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" values="M 0 0 L 6.53 -3.47 A 7.4 7.4 0 1 0 6.53 3.47 Z;M 0 0 L 7.32 -0.5 A 7.4 7.4 0 1 0 7.32 0.5 Z;M 0 0 L 6.53 -3.47 A 7.4 7.4 0 1 0 6.53 3.47 Z"/>
</path>
<circle cx="1.8" cy="-2.8" r="0.88" fill="${p.pacEye}"/>
<animateMotion dur="${PAC_LOOP_SECONDS}s" repeatCount="indefinite" rotate="auto" path="${pacPath}"/>
</g>
<g class="score-pops">${popMarkup}</g>
</g>
<g class="still-layer">${stillPelletMarkup}${stillGhostMarkup}${stillPacmanMarkup}</g>
<rect x="32" y="224" width="896" height="118" rx="12" fill="url(#panelBg)" stroke="${p.panelStroke}" stroke-width="0.8" stroke-opacity="0.24"/>
<g>
<text x="48" y="245" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.7" fill="${p.amber}">THE GHOSTS</text>
<path d="M 148 242 H 474" stroke="${p.brass}" stroke-width="0.6" opacity="0.25"/>
${ghostLegend}
<path d="M 488 238 V 328" stroke="${p.brass}" stroke-width="0.7" opacity="0.22"/>
<text x="508" y="245" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="8.6" font-weight="700" letter-spacing="1.7" fill="${p.cyan}">BONUS ITEMS</text>
<text x="912" y="245" text-anchor="end" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.2" letter-spacing="1" fill="${p.sub}">TOP LANGUAGES // BY BYTES</text>
<g>${langSegments}</g>
${langLegend}
<text x="508" y="323" font-family="ui-monospace, 'SFMono-Regular', 'Cascadia Mono', 'Roboto Mono', Menlo, Consolas, monospace" font-size="7.1" letter-spacing="1" fill="${p.sub}" opacity="0.8">NORMALIZED SHARE · TOP 5 PUBLIC NON-FORK REPOS</text>
</g>
</g>
</svg>`;
}

function buildReadme(data, stats) {
  const heroAlt = `${NAME} — Singularity hero: ${formatNumber(stats.total)} contributions across ${stats.activeDays} active days, longest streak ${stats.longestStreak} days`;
  const pacAlt = `${NAME} — Pac-Man contribution maze: ${formatNumber(stats.total)} contributions, ${stats.activeDays} active days, best day ${stats.bestCount} on ${shortDate(stats.bestDay.date)}, longest streak ${stats.longestStreak} days`;
  const links = [
    `<a href="${LINKS.portfolio}">Portfolio</a>`,
    `<a href="${LINKS.linkedin}">LinkedIn</a>`,
    `<a href="${LINKS.leetcode}">LeetCode</a>`,
    `<a href="${LINKS.codeforces}">Codeforces</a>`,
    `<a href="${LINKS.email}">Email</a>`,
  ].join(' · ');
  const buildLines = PROJECTS.map((project) => {
    const live = project.live ? ` · **[Live demo ↗](${project.live})**` : '';
    return `- **${project.id} · [${project.name}](${project.repo})** — ${project.blurb} \`${project.stack}\`${live}`;
  });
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
    `  ${links}`,
    `</p>`,
    ``,
    `> Building full-stack, AI and systems software with an editorial eye — fast interfaces, thoughtful models and low-level tools that feel calm to use.<br>**Now building:** Pulse, KeyPulse and CodeForge.`,
    ``,
    `<p align="center">`,
    `  <picture>`,
    `    <source media="(prefers-color-scheme: dark)" srcset="assets/pacman-board-dark.svg">`,
    `    <source media="(prefers-color-scheme: light)" srcset="assets/pacman-board-light.svg">`,
    `    <img src="assets/pacman-board-light.svg" alt="${escapeXml(pacAlt)}" width="100%">`,
    `  </picture>`,
    `</p>`,
    ``,
    `<details>`,
    `<summary>How to read the instruments</summary>`,
    ``,
    `- **Singularity hero** — every one of the last 365 days is a particle in a Keplerian orbit around Gargantua. Busier days sit closer to the event horizon, burn brighter and run faster; quiet days become outer dust. The left readout tracks yearly contributions, active days and the longest streak.`,
    `- **Pac-Man maze** — the 52 × 7 arcade board is the contribution calendar, Sunday top to Saturday bottom. Dim dots are quiet days, brass and amber pellets are 1–2 and 3–5 commits, and the pulsing power pellets mark the busiest corridor days.`,
    `- **The ghosts** — Pulse, KeyPulse, CodeForge and Resume AI patrol the corridors. Pac-Man follows a verified wall-free route, clears pellets as he passes, powers up, eats two ghosts for +200 and +400, and sends their eyes back to the pen.`,
    `</details>`,
    ``,
    `### Featured Builds`,
    ``,
    ...buildLines,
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
  fs.mkdirSync(assetsDir, { recursive: true });
  const outputs = {
    'singularity-hero-dark.svg': renderHero('dark', stats),
    'singularity-hero-light.svg': renderHero('light', stats),
    'pacman-board-dark.svg': renderPacman('dark', data, stats),
    'pacman-board-light.svg': renderPacman('light', data, stats),
  };
  for (const [filename, contents] of Object.entries(outputs)) {
    fs.writeFileSync(path.join(assetsDir, filename), contents);
  }
  fs.writeFileSync(path.join(root, 'README.md'), buildReadme(data, stats));
  console.log(`Generated profile assets from ${data.source} data: ${stats.total} contributions, ${stats.activeDays} active days, ${stats.longestStreak}-day streak.`);
}

main().catch((error) => {
  console.error(error.stack || error.message || String(error));
  process.exit(1);
});
