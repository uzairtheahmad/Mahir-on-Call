// Shared site-wide data: navigation, contact details, team.
// Every page is hosted here; the only external links are online services (admission
// portal, degree verification, library catalogue) and social media.

export const OFFICIAL = 'https://pwr.nu.edu.pk';

export const SITE = {
  name: 'FAST-NUCES Peshawar',
  shortName: 'FAST PWR',
  project: 'Mahir on Call',
  tagline: 'Urdu voice assistant for FAST-NUCES Peshawar',
  description:
    'Unofficial rebuild of the FAST University Peshawar (FAST-NUCES) campus website with Mahir on Call, an Urdu voice assistant that answers FAST admission, entry test, fee structure and program questions instantly. A Final Year Project.',
  repo: 'https://github.com/uzairtheahmad/Mahir-on-Call',
};

export const CONTACT = {
  phone: '+92 (0)91 111 128 128',
  phoneHref: 'tel:+9291111128128',
  timings: 'Mon-Fri 8:00-17:00',
  address: ['160 Industrial Estate,', 'Hayatabad, Peshawar, Pakistan.'],
  mapHref: 'https://goo.gl/maps/4t2KChWrtBPvrzbq9',
  emails: ['admissions.pwr@nu.edu.pk', 'academics.pwr@nu.edu.pk'],
};

export const SOCIALS = [
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/fast.pwr.official', color: '#1877f2' },
  { name: 'X (Twitter)', icon: 'x', href: 'https://x.com/FASTPWROFFICIAL', color: '#000000' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/fast.pwr.official', color: '#e1306c' },
  { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/FASTNUCESPWR', color: '#0a66c2' },
] as const;

export const TOP_LINKS = [
  { label: 'Career', href: '/careers/' },
  { label: 'Library', href: '/library/' },
  { label: 'Tenders', href: '/tenders/' },
];

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about-campus/',
    children: [
      { label: 'About Campus', href: '/about-campus/' },
      { label: 'Vision & Mission', href: '/vision-mission/' },
      { label: 'Director Message', href: '/director-message/' },
      { label: 'Campus Facilities', href: '/campus-facilities/' },
      { label: 'Library', href: '/library/' },
      { label: 'Campus Staff', href: '/staff/' },
      { label: 'Campus in Pictures', href: '/campus-in-pictures/' },
    ],
  },
  {
    label: 'QEC',
    href: '/qec/about-iqae/',
    children: [
      { label: 'About IQAE', href: '/qec/about-iqae/' },
      { label: 'IQAE Self Assessment Status', href: '/qec/self-assessment/' },
      { label: 'IQAE Evaluators', href: '/qec/evaluators/' },
      {
        label: 'Capacity Building',
        href: '/qec/trainings/',
        children: [
          { label: 'Faculty/Staff Trainings', href: '/qec/trainings/' },
          { label: 'Contributions', href: '/qec/contributions/' },
          { label: 'Participations', href: '/qec/participations/' },
        ],
      },
      { label: 'Downloads', href: '/qec/downloads/' },
      { label: 'Events', href: '/qec/events/' },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions/how-to-apply/',
    children: [
      { label: 'How to Apply', href: '/admissions/how-to-apply/' },
      { label: 'Degree Programs', href: '/admissions/degree-programs/' },
      { label: 'Admission Schedule', href: '/admissions/schedule/' },
      { label: 'Fee Structure', href: '/admissions/fee-structure/' },
      { label: 'Eligibility Criteria', href: '/admissions/eligibility-criteria/' },
      { label: 'Entry Test', href: '/admissions/entry-test/' },
      { label: 'Merit Calculator', href: '/admissions/merit-calculator/' },
      { label: 'Loans & Scholarships', href: '/admissions/scholarships/' },
      { label: 'Admission FAQs', href: '/admissions/faq/' },
      { label: 'Apply Now', href: 'https://admissions.nu.edu.pk/OLAR/Login' },
    ],
  },
  {
    label: 'Departments',
    href: '/departments/computer-science/',
    children: [
      {
        label: 'Computer Engineering',
        href: '/departments/faculty/computer-engineering/',
        children: [{ label: 'Faculty Members', href: '/departments/faculty/computer-engineering/' }],
      },
      {
        label: 'Computer Science',
        href: '/departments/computer-science/',
        children: [
          { label: 'Faculty Members', href: '/departments/faculty/computer-science/' },
          { label: 'Degrees offered CS', href: '/departments/computer-science/' },
        ],
      },
      {
        label: 'Electrical Engineering',
        href: '/departments/electrical-engineering/',
        children: [
          { label: 'Faculty Members', href: '/departments/faculty/electrical-engineering/' },
          { label: 'Outcome Based Education', href: '/departments/electrical-engineering/outcome-based-education/' },
          { label: 'CPD Activities', href: '/departments/electrical-engineering/cpd-activities/' },
          { label: 'Degrees offered', href: '/departments/electrical-engineering/' },
        ],
      },
      {
        label: 'Science & Humanities',
        href: '/departments/faculty/sciences-humanities/',
        children: [{ label: 'Faculty Members', href: '/departments/faculty/sciences-humanities/' }],
      },
      { label: 'HEC Approved Faculty', href: '/departments/faculty/hec-approved/' },
    ],
  },
  {
    label: 'Research',
    href: '/research/cocl/',
    children: [
      { label: 'CoCL', href: '/research/cocl/' },
      { label: 'NUSyS Lab', href: '/research/nusys/' },
    ],
  },
  {
    label: 'Student',
    href: '/student/hostel/',
    children: [
      { label: 'Campus Hostel', href: '/student/hostel/' },
      { label: 'Final Year Project', href: '/student/final-year-projects/' },
      { label: 'Notice Board', href: '/student/notice-board/' },
      { label: 'Societies', href: '/student/societies/' },
      { label: 'Code of Conduct', href: '/student/code-of-conduct/' },
      { label: 'Academic Calendar', href: '/student/academic-calendar/' },
      { label: 'Dean List', href: '/student/deans-list/' },
      { label: 'Academic Rules', href: '/student/academic-rules/' },
      { label: 'Grading & GPA Calculator', href: '/student/grading/' },
      { label: 'Degree Verification', href: 'http://www.nu.edu.pk/Student/dvp' },
      { label: 'Anti Harassment Committee', href: '/student/anti-harassment/' },
    ],
  },
  { label: 'Contact Us', href: '/contact/' },
];

export const isExternal = (href: string) => /^https?:\/\//.test(href);

/** The FYP team. Photos live in src/assets/team. */
export const TEAM = [
  {
    name: 'Uzair Ahmad',
    profile: 'https://uzairahmad.dev',
    role: 'Project Lead',
    rollNo: '22P-9021',
    photo: 'uzair',
    links: [
      { label: 'Website', href: 'https://uzairahmad.dev', icon: 'globe' },
      { label: 'GitHub', href: 'https://github.com/uzairtheahmad', icon: 'github' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/uzairtheahmad/', icon: 'linkedin' },
    ],
  },
  {
    name: 'Arsalan Mateen',
    profile: 'https://www.linkedin.com/in/arsalanmateen/',
    role: 'Web Developer & UI/UX Designer',
    rollNo: '22P-9024',
    photo: 'arsalan',
    links: [{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/arsalanmateen/', icon: 'linkedin' }],
  },
  {
    name: 'Muhammad Sohaib',
    profile: 'https://www.linkedin.com/in/muhammad-sohaib-khan-5b6b1b255/',
    role: 'AI / ML Engineer',
    rollNo: '22P-9035',
    photo: 'sohaib',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-sohaib-khan-5b6b1b255/', icon: 'linkedin' },
    ],
  },
] as const;

export const SUPERVISOR = {
  name: 'Muhammad Umer Haroon',
  title: 'Lecturer, Department of Computer Science',
  org: 'FAST-NUCES Peshawar',
};
