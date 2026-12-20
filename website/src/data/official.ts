// Content mirrored from the official FAST-NUCES websites (pwr.nu.edu.pk and nu.edu.pk),
// so visitors find it here instead of being sent away. Regenerated with the sync script.
import raw from './official.json';

export interface Person { name: string; role: string; extra: string[]; email: string; phone: string; photo: string | null }
export interface PeopleGroup { group: string; people: Person[] }
export interface NewsItem { id: number; title: string; date: string; image: string | null; html: string }
export interface EventItem { title: string; host: string; venue: string; date: string; time: string; image: string | null; html: string }
export interface EligGroup {
  title: string;
  sections: Partial<Record<'Degree' | 'Admission Test' | 'Eligibility' | 'Selection Criteria', string[][]>>;
  notes: { text: string; sub: string[] }[];
}

export const OFFICIAL_PAGES = raw.pages as Record<string, { title: string; html: string }>;
export const STAFF = raw.staff as PeopleGroup[];
export const FACULTY = raw.faculty as Record<'cs' | 'ce' | 'ee' | 'sh' | 'hec', PeopleGroup[]>;
export const SOCIETIES = raw.societies as { guild: string; items: { name: string; advisors: string }[] }[];
export const FAQ = raw.faq as { q: string; html: string }[];
export const ELIGIBILITY = raw.eligibility as { level: string; groups: EligGroup[] }[];
export const DEANS_LIST = raw.deansList as unknown as { intro: string; semesters: { semester: string; counts: Record<string, number> }[] };
const EVENTS = raw.events as Record<string, EventItem>;
const LISTS = raw.eventLists as { qec: number[]; cpd: number[] };

/** "Sep 03, 26" -> Date (the official site prints two-digit years). */
export function parseOfficialDate(s: string): Date | null {
  const m = s.match(/([A-Za-z]{3})\s+(\d{1,2}),\s*(\d{2,4})/);
  if (!m) return null;
  const y = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]);
  const d = new Date(`${m[1]} ${m[2]}, ${y}`);
  return Number.isNaN(d.getTime()) ? null : d;
}
export const formatDate = (d: Date | null, raw = '') =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : raw;

const slugify = (s: string) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70);

export const NEWS = (raw.news as NewsItem[])
  .map((n) => ({ ...n, slug: `${slugify(n.title)}-${n.id}`, when: parseOfficialDate(n.date) }))
  .sort((a, b) => (b.when?.getTime() ?? 0) - (a.when?.getTime() ?? 0));
export const newsHref = (id: number) => {
  const n = NEWS.find((x) => x.id === id);
  return n ? `/news/${n.slug}/` : '/news/';
};

// The official list repeats some events under a second id: keep the first of each, and
// remember which id a repeat should point to.
const SAME_AS = new Map<number, number>();
const eventsFor = (ids: number[]) => {
  const first = new Map<string, number>();
  return ids
    .filter((id) => EVENTS[id])
    .map((id) => ({ id, ...EVENTS[id], when: parseOfficialDate(EVENTS[id].date) }))
    .filter((e) => {
      const k = `${e.title.trim().toLowerCase()}|${e.date}`;
      if (first.has(k)) { SAME_AS.set(e.id, first.get(k)!); return false; }
      first.set(k, e.id);
      return true;
    })
    .sort((a, b) => (b.when?.getTime() ?? 0) - (a.when?.getTime() ?? 0));
};
export const QEC_EVENTS = eventsFor(LISTS.qec.concat([184, 185, 186, 187].filter((i) => !LISTS.qec.includes(i))));
export const CPD_EVENTS = eventsFor(LISTS.cpd);
export const eventHref = (id: number) =>
  (LISTS.cpd.includes(id) ? '/departments/electrical-engineering/cpd-activities/' : '/qec/events/') + `#event-${SAME_AS.get(id) ?? id}`;

/** Plain text of an HTML snippet, for meta descriptions and excerpts. */
export const plain = (html: string, max = 160) => {
  const t = html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t;
};

// Official program pages we host, by their code on nu.edu.pk/Program/<code>.
const PROGRAM_PAGES: Record<string, string> = {
  'BS(AI)': '/admissions/programs/bs-artificial-intelligence/', 'BS(CE)': '/admissions/programs/bs-computer-engineering/',
  'BS(CS)': '/departments/computer-science/', 'BS(SE)': '/departments/software-engineering/', 'BS(EE)': '/departments/electrical-engineering/',
  'MS(DS)': '/admissions/programs/ms-data-science/', 'MS(CS)': '/admissions/programs/ms-computer-science/',
  'MS(EE)': '/admissions/programs/ms-electrical-engineering/', 'PhD(CS)': '/admissions/programs/phd-computer-science/',
  'PhD(EE)': '/admissions/programs/phd-electrical-engineering/',
};
const FILE = /\.(pdf|docx?|xlsx?|pptx?|zip|rar|jpe?g|png)(\?|$)/i;

/** Point links in mirrored HTML at this site. Links to official pages we don't host
 *  become plain text; documents, the job portal and other services stay external. */
export function localizeLinks(html: string): string {
  return html
    .replace(/href="\/news\/(\d+)\/"/g, (_, id) => `href="${newsHref(Number(id))}"`)
    .replace(/https?:\/\/pwr\.nu\.edu\.pk\/cs-faculty-profile\/\?cs-profile=\d+/g, '/departments/faculty/computer-science/')
    .replace(/https?:\/\/(?:www\.)?nu\.edu\.pk\/University\/HECSupervisors/gi, '/departments/faculty/hec-approved/')
    .replace(/https?:\/\/(?:www\.)?nu\.edu\.pk\/Program\/([A-Za-z]+\([A-Za-z]+\))/g, (m, code) => PROGRAM_PAGES[code] ?? m)
    .replace(/<a\b[^>]*href="(https?:\/\/(?:www\.)?(?:pwr\.)?nu\.edu\.pk\b[^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (m, href: string, inner: string) =>
      FILE.test(href) || /\/Career\/Details\//i.test(href) ? m : inner)
    // "Click here" says nothing out of context: name where the link goes.
    .replace(/(<a\b[^>]*href="([^"]+)"[^>]*>)(\s*(?:<strong>)?\s*)Click Here(\s*(?:<\/strong>)?\s*)<\/a>/gi, (m, open: string, href: string, pre: string, post: string) => {
      const label = /eligibility/.test(href) ? 'Selection criteria for each program'
        : /admissions\.nu\.edu\.pk/.test(href) ? 'Open the online admission portal' : null;
      return label ? `${open}${pre}${label}${post}</a>` : m;
    })
    // Leftovers from the official program pages' tab widget.
    .replace(/Program Info\s*\(\s*<a href="javascript:;">[^<]*<\/a>\s*\)/g, '')
    .replace(/(^|>)\s*Tentative Study Plan\s*(?=<table)/g, '$1<h2>Tentative Study Plan</h2>')
    // "<strong>Program Mission: </strong><br/>" labels become real headings.
    .replace(/(<p>)?<strong>([A-Z][^<:]{3,70}):\s*<\/strong>\s*(?:<br\/>)?/g, (_, p = '', label: string) => `<h3>${label}</h3>${p}`)
    .replace(/<p>\s*<\/p>/g, '');
}
