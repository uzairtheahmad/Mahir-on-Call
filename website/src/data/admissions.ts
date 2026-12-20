// Eligibility and selection criteria from nu.edu.pk/Admissions/EligibilityCriteria, tidied for display
// and for the merit calculator.
import { ELIGIBILITY, type EligGroup } from './official';

export interface Program {
  title: string;
  slug: string;
  level: string;
  degrees: string[];
  testNote: string;
  tests: string[];
  eligibility: { what: string; req: string }[];
  weights: { what: string; pct: number | null; raw: string }[];
  notes: string[];
}

const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const dropIndex = (row: string[]) => (row.length > 1 && /^\d+$/.test(row[0]) ? row.slice(1) : row);

function normalise(level: string, g: EligGroup): Program {
  const s = g.sections;
  const testRows = s['Admission Test'] ?? [];
  let testNote = '';
  const tests = testRows.map((r) => {
    if (r.length > 1 && /select/i.test(r[0])) { testNote = r[0]; return r[r.length - 1]; }
    return r[r.length - 1];
  });
  const notes = [...new Set(g.notes.flatMap((n) => [n.text, ...n.sub.map((x) => `• ${x}`)])
    .map((t) => t.replace(/^Note\s*\d*:\s*/i, '').trim())
    .filter((t) => t && !/^\*\s*For details/i.test(t)))];
  return {
    title: g.title,
    slug: slugify(g.title),
    level,
    degrees: (s.Degree ?? []).map((r) => r.join(' ')),
    testNote,
    tests,
    eligibility: (s.Eligibility ?? []).map(dropIndex).map((r) => ({ what: r[0], req: r.slice(1).join(' ') })),
    weights: (s['Selection Criteria'] ?? []).map(dropIndex).map((r) => {
      const raw = r.slice(1).join(' ');
      const m = raw.match(/(\d+(?:\.\d+)?)\s*%/);
      return { what: r[0], pct: m ? Number(m[1]) : null, raw };
    }),
    notes,
  };
}

export const LEVELS = ELIGIBILITY.map((l) => ({
  level: l.level.replace(/\.\s*Programs/, ' Programs').replace('PhD Programs', 'PhD Programs'),
  programs: l.groups.map((g) => normalise(l.level, g)),
}));
export const PROGRAMS = LEVELS.flatMap((l) => l.programs);

export type PartKind = 'test' | 'interview' | 'hssc' | 'ssc' | 'degree';

/** Programs whose merit is a weighted sum of percentages we can ask for. */
export const MERIT_PROGRAMS = PROGRAMS.filter((p) => p.weights.length >= 2 && p.weights.every((w) => w.pct !== null)).map((p) => ({
  slug: p.slug,
  title: p.title,
  level: p.level,
  parts: p.weights.map((w) => ({
    label: w.what.replace(/^Weightage of\s*/i, '').replace(/^past academic record/i, 'Bachelor').replace(/\s*\/\s*equivalent/i, ' (or equivalent)'),
    weight: w.pct as number,
    kind: (/test/i.test(w.what) ? 'test' : /interview/i.test(w.what) ? 'interview' : /hssc|fsc|a-level/i.test(w.what) ? 'hssc' : /ssc|matric/i.test(w.what) ? 'ssc' : 'degree') as PartKind,
  })),
}));
