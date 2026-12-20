// Inner pages mirrored from pwr.nu.edu.pk. Their HTML lives in pages.json
// (extracted and cleaned from the official pages on 20 Dec 2026).
import raw from './pages.json';

export const SYNCED_ON = '2026-12-20';

type Section = 'About' | 'Admissions' | 'Student' | 'QEC' | 'Departments';

export interface InnerPage {
  path: string; // route, without leading/trailing slash
  key: keyof typeof raw;
  title: string;
  section: Section;
  officialPath: string;
  description: string;
  /** Full <title> text, written around what people search for. */
  seoTitle?: string;
  /** Visible page heading (H1) when it should differ from the menu label. */
  heading?: string;
}

export const INNER_PAGES: InnerPage[] = [
  { path: 'about-campus', key: 'about-us', title: 'About Campus', section: 'About', officialPath: 'pages/about-us',
    description: 'About FAST University Peshawar, the FAST-NUCES Peshawar campus in Hayatabad, established in 2001: its building, computer labs, library and student facilities.',
    seoTitle: 'About FAST University Peshawar Campus (FAST-NUCES)', heading: 'About FAST-NUCES Peshawar Campus' },
  { path: 'vision-mission', key: 'vision', title: 'Vision & Mission', section: 'About', officialPath: 'pages/vision',
    description: 'The vision and mission of FAST-NUCES: producing world-class professionals who are responsible citizens and good human beings.',
    seoTitle: 'Vision & Mission of FAST-NUCES | FAST University Peshawar' },
  { path: 'director-message', key: 'dir-message', title: 'Director Message', section: 'About', officialPath: 'pages/dir-message',
    description: 'A welcome message from the Director of the FAST-NUCES Peshawar campus.',
    seoTitle: 'Director\'s Message | FAST-NUCES Peshawar Campus' },
  { path: 'campus-facilities', key: 'campus-facilities', title: 'Campus Facilities', section: 'About', officialPath: 'pages/campus-facilities',
    description: 'Facilities at the FAST University Peshawar campus: computer and engineering labs, library, sports, cafeterias, transport and more.',
    seoTitle: 'FAST Peshawar Campus Facilities: Labs, Library, Sports & Transport', heading: 'FAST Peshawar Campus Facilities' },
  { path: 'library', key: 'library', title: 'Library', section: 'About', officialPath: 'pages/library',
    description: 'The FAST-NUCES Peshawar campus library: collection, digital resources and services.',
    seoTitle: 'FAST University Peshawar Library | FAST-NUCES', heading: 'FAST Peshawar Library' },
  { path: 'admissions/how-to-apply', key: 'how-apply', title: 'How to Apply', section: 'Admissions', officialPath: 'pages/how-apply',
    description: 'How to apply for FAST NUCES admission at the Peshawar campus: the online admission application, your Application Reference Number (ARN) and the NU admission test (FAST entry test).',
    seoTitle: 'How to Apply for FAST University Admission (Peshawar Campus)', heading: 'How to Apply for FAST Admission' },
  { path: 'admissions/degree-programs', key: 'degree-programs', title: 'Degree Programs', section: 'Admissions', officialPath: 'pages/degree-programs',
    description: 'Degree programs offered by FAST NUCES on each campus. FAST Peshawar offers BS Computer Science, Software Engineering, Artificial Intelligence and Computer Engineering, MS Computer Science, MS Data Science and PhD Computer Science.',
    seoTitle: 'FAST University Programs: BS, MS & PhD Degrees by Campus', heading: 'FAST University Degree Programs' },
  { path: 'admissions/schedule', key: 'admission-schedule', title: 'Admission Schedule', section: 'Admissions', officialPath: 'pages/admission-schedule',
    description: 'FAST NUCES admission schedule for Spring 2027: last date to apply, NU admission test (FAST entry test) date, merit list announcement, interviews and start of classes.',
    seoTitle: 'FAST Admission Schedule Spring 2027: Last Date to Apply, Entry Test & Merit List', heading: 'FAST Admission Schedule' },
  { path: 'admissions/fee-structure', key: 'fee-structure', title: 'Fee Structure', section: 'Admissions', officialPath: 'pages/fee-structure',
    description: 'FAST University fee structure for 2026-27: Rs 12,000 tuition per credit hour for BS, MS and PhD, Rs 30,000 admission fee, Rs 20,000 refundable security deposit, refund policy and how to pay.',
    seoTitle: 'FAST University Fee Structure 2026-27 (Per Credit Hour & Semester)', heading: 'FAST University Fee Structure' },
  { path: 'student/hostel', key: 'hostel', title: 'Campus Hostels', section: 'Student', officialPath: 'pages/hostel',
    description: 'FAST Peshawar hostel guide: on-campus hostels for male students, private hostels for female students near Hayatabad, the allotment procedure and documents you need.',
    seoTitle: 'FAST Peshawar Hostel: Campus-Managed & Private Hostels', heading: 'FAST Peshawar Hostels' },
  { path: 'student/anti-harassment', key: 'geiah-policy', title: 'Anti Harassment Committee', section: 'Student', officialPath: 'pages/geiah-policy',
    description: 'The campus GEIAH (gender equality and anti-harassment) committee at FAST-NUCES Peshawar.',
    seoTitle: 'Anti Harassment (GEIAH) Committee | FAST-NUCES Peshawar' },
  { path: 'qec/about-iqae', key: 'about-iqae', title: 'About IQAE', section: 'QEC', officialPath: 'pages/about-iqae',
    description: 'About the Institutional Quality Assurance and Enhancement (IQAE) office at FAST-NUCES Peshawar.',
    seoTitle: 'About IQAE | FAST-NUCES Peshawar' },
  { path: 'qec/self-assessment', key: 'iqae-self-assessment', title: 'IQAE Self Assessment Status', section: 'QEC', officialPath: 'pages/iqae-self-assessment',
    description: 'Self assessment status of programs at FAST-NUCES Peshawar under IQAE.',
    seoTitle: 'IQAE Self Assessment Status | FAST-NUCES Peshawar' },
  { path: 'qec/evaluators', key: 'iqae-evaluators', title: 'IQAE Evaluators', section: 'QEC', officialPath: 'pages/iqae-evaluators',
    description: 'IQAE program evaluators at FAST-NUCES Peshawar.',
    seoTitle: 'IQAE Evaluators | FAST-NUCES Peshawar' },
  { path: 'departments/computer-science', key: 'computer-science', title: 'Computer Science', section: 'Departments', officialPath: 'computer-science/',
    description: 'The Computer Science department at FAST University Peshawar: BS Computer Science (BS CS) program objectives, learning outcomes and degrees.',
    seoTitle: 'BS Computer Science at FAST University Peshawar | FAST-NUCES', heading: 'Computer Science at FAST Peshawar' },
  { path: 'departments/software-engineering', key: 'software-engineering', title: 'Software Engineering', section: 'Departments', officialPath: 'software-engineering/',
    description: 'BS Software Engineering at FAST University Peshawar (FAST-NUCES): program educational objectives and learning outcomes.',
    seoTitle: 'BS Software Engineering at FAST University Peshawar | FAST-NUCES', heading: 'Software Engineering at FAST Peshawar' },
  { path: 'departments/electrical-engineering', key: 'electrical-engineering', title: 'Electrical Engineering', section: 'Departments', officialPath: 'electrical-engineering/',
    description: 'The Electrical Engineering department at FAST University Peshawar (FAST-NUCES): program objectives, learning outcomes and degrees.',
    seoTitle: 'Electrical Engineering at FAST University Peshawar | FAST-NUCES', heading: 'Electrical Engineering at FAST Peshawar' },
];

// The official site marks "offered" cells with an icon-font link (<a class="fa fa-check">),
// which the copy keeps as an empty <a></a>. Draw a real checkmark there instead.
const CHECK =
  '<td class="tick"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Offered"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></td>';
const NO_CHECK = '<td class="tick"><span class="visually-hidden">Not offered</span></td>';

const COPY_SVG =
  '<span class="ic ic-copy"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg></span>' +
  '<span class="ic ic-done"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>' +
  '<span class="tip" aria-hidden="true">Copied</span>';
const copyButton = (value: string, what: string) =>
  `<button type="button" class="copy-btn light" data-copy="${value}" aria-label="Copy ${what} ${value}" title="Copy">${COPY_SVG}</button>`;

/** Make plain email addresses clickable and give every email/phone link a copy button. */
function addCopyButtons(html: string): string {
  return html
    .replace(/(<a\b[^>]*>[\s\S]*?<\/a>)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g, (m, link, email) =>
      link ? link : `<a href="mailto:${email}">${email}</a>`,
    )
    .replace(/<a\b[^>]*href="(mailto|tel):\s*([^"]+)"[^>]*>[\s\S]*?<\/a>/g, (m, kind, value) =>
      `<span class="copy-wrap">${m}${copyButton(value.trim(), kind === 'mailto' ? 'email address' : 'phone number')}</span>`,
    );
}

/** Renumber the mirrored page's headings so they start at h2 (the page title is the h1)
 *  and never skip a level, keeping their nesting. */
function fixHeadingOrder(html: string): string {
  const stack: { from: number; to: number }[] = [];
  const levels: number[] = [];
  for (const m of html.matchAll(/<h([1-6])\b/g)) {
    const from = Number(m[1]);
    while (stack.length && stack[stack.length - 1].from >= from) stack.pop();
    const to = Math.min(stack.length ? stack[stack.length - 1].to + 1 : 2, 6);
    stack.push({ from, to });
    levels.push(to);
  }
  let i = 0, j = 0;
  return html
    .replace(/<h[1-6]\b/g, () => `<h${levels[i++]}`)
    .replace(/<\/h[1-6]>/g, () => `</h${levels[j++]}>`);
}

/** Cleaned HTML for a page, with tables wrapped so they scroll on phones. */
export function pageHtml(key: InnerPage['key']): string {
  let html = raw[key].html;
  if (key === 'degree-programs') {
    html = html.replace(/<td>\s*<a><\/a>\s*<\/td>/g, CHECK).replace(/<td>\s*<\/td>/g, NO_CHECK);
  }
  // Drop the stray, unlabeled <input/> left over from the original page's search box.
  html = html.replace(/<input\s*\/?>/g, '');
  return addCopyButtons(fixHeadingOrder(html))
    .replace(/<table/g, '<div class="table-wrap"><table')
    .replace(/<\/table>/g, '</table></div>');
}

export const SECTION_LANDING: Record<Section, string> = {
  About: '/about-campus/',
  Admissions: '/admissions/how-to-apply/',
  Student: '/student/hostel/',
  QEC: '/qec/about-iqae/',
  Departments: '/departments/computer-science/',
};
