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
}

export const INNER_PAGES: InnerPage[] = [
  { path: 'about-campus', key: 'about-us', title: 'About Campus', section: 'About', officialPath: 'pages/about-us',
    description: 'About the FAST-NUCES Peshawar campus: established in 2001 in Hayatabad, its building, labs, library and student facilities.' },
  { path: 'vision-mission', key: 'vision', title: 'Vision & Mission', section: 'About', officialPath: 'pages/vision',
    description: 'The vision and mission of FAST-NUCES: producing world-class professionals who are responsible citizens and good human beings.' },
  { path: 'director-message', key: 'dir-message', title: 'Director Message', section: 'About', officialPath: 'pages/dir-message',
    description: 'A welcome message from the Director of the FAST-NUCES Peshawar campus.' },
  { path: 'campus-facilities', key: 'campus-facilities', title: 'Campus Facilities', section: 'About', officialPath: 'pages/campus-facilities',
    description: 'Facilities at FAST-NUCES Peshawar: labs, library, sports, cafeterias, transport and more.' },
  { path: 'library', key: 'library', title: 'Library', section: 'About', officialPath: 'pages/library',
    description: 'The FAST-NUCES Peshawar campus library: collection, digital resources and services.' },
  { path: 'admissions/how-to-apply', key: 'how-apply', title: 'How to Apply', section: 'Admissions', officialPath: 'pages/how-apply',
    description: 'How to apply for admission at FAST-NUCES Peshawar: application steps, admission test and required documents.' },
  { path: 'admissions/degree-programs', key: 'degree-programs', title: 'Degree Programs', section: 'Admissions', officialPath: 'pages/degree-programs',
    description: 'BS, MS and PhD degree programs offered at FAST-NUCES Peshawar in computing, engineering and sciences.' },
  { path: 'admissions/schedule', key: 'admission-schedule', title: 'Admission Schedule', section: 'Admissions', officialPath: 'pages/admission-schedule',
    description: 'Tentative admission schedule for FAST-NUCES: application dates, admission tests, merit lists and commencement of classes.' },
  { path: 'admissions/fee-structure', key: 'fee-structure', title: 'Fee Structure', section: 'Admissions', officialPath: 'pages/fee-structure',
    description: 'Fee structure for undergraduate and graduate programs at FAST-NUCES Peshawar.' },
  { path: 'student/hostel', key: 'hostel', title: 'Campus Hostels', section: 'Student', officialPath: 'pages/hostel',
    description: 'Campus-managed and private hostels for FAST-NUCES Peshawar students in Hayatabad.' },
  { path: 'student/anti-harassment', key: 'geiah-policy', title: 'Anti Harassment Committee', section: 'Student', officialPath: 'pages/geiah-policy',
    description: 'The campus GEIAH (gender equality and anti-harassment) committee at FAST-NUCES Peshawar.' },
  { path: 'qec/about-iqae', key: 'about-iqae', title: 'About IQAE', section: 'QEC', officialPath: 'pages/about-iqae',
    description: 'About the Institutional Quality Assurance and Enhancement (IQAE) office at FAST-NUCES Peshawar.' },
  { path: 'qec/self-assessment', key: 'iqae-self-assessment', title: 'IQAE Self Assessment Status', section: 'QEC', officialPath: 'pages/iqae-self-assessment',
    description: 'Self assessment status of programs at FAST-NUCES Peshawar under IQAE.' },
  { path: 'qec/evaluators', key: 'iqae-evaluators', title: 'IQAE Evaluators', section: 'QEC', officialPath: 'pages/iqae-evaluators',
    description: 'IQAE program evaluators at FAST-NUCES Peshawar.' },
  { path: 'departments/computer-science', key: 'computer-science', title: 'Computer Science', section: 'Departments', officialPath: 'computer-science/',
    description: 'The Computer Science department at FAST-NUCES Peshawar: BS(CS) program objectives, learning outcomes and degrees.' },
  { path: 'departments/software-engineering', key: 'software-engineering', title: 'Software Engineering', section: 'Departments', officialPath: 'software-engineering/',
    description: 'BS Software Engineering at FAST-NUCES Peshawar: program educational objectives and learning outcomes.' },
  { path: 'departments/electrical-engineering', key: 'electrical-engineering', title: 'Electrical Engineering', section: 'Departments', officialPath: 'electrical-engineering/',
    description: 'The Electrical Engineering department at FAST-NUCES Peshawar: program objectives, outcomes and degrees.' },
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

/** Cleaned HTML for a page, with tables wrapped so they scroll on phones. */
export function pageHtml(key: InnerPage['key']): string {
  let html = raw[key].html;
  if (key === 'degree-programs') {
    html = html.replace(/<td>\s*<a><\/a>\s*<\/td>/g, CHECK).replace(/<td>\s*<\/td>/g, NO_CHECK);
  }
  // Drop the stray, unlabeled <input/> left over from the original page's search box.
  html = html.replace(/<input\s*\/?>/g, '');
  return addCopyButtons(html)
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
