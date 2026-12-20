// Shared site-wide data: navigation, contact details, team.
// Links that this rebuild doesn't host point to the official campus website.

export const OFFICIAL = 'https://pwr.nu.edu.pk';
const off = (path: string) => `${OFFICIAL}/${path}`;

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
  { label: 'Career', href: 'http://www.nu.edu.pk/Career' },
  { label: 'Library', href: 'https://nu.insigniails.com/' },
  { label: 'Tenders', href: off('tenders/') },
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
      { label: 'Campus Staff', href: off('staff') },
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
        href: off('faculty-staff-trainings/'),
        children: [
          { label: 'Faculty/Staff Trainings', href: off('faculty-staff-trainings/') },
          { label: 'Contributions', href: off('contributions/') },
          { label: 'Participations', href: off('participations/') },
        ],
      },
      { label: 'Downloads', href: off('qec-downloads/') },
      { label: 'Events', href: off('qec-events/') },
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
      { label: 'Apply Now', href: 'https://admissions.nu.edu.pk/OLAR/Login' },
      { label: 'Eligibility Criteria', href: 'http://www.nu.edu.pk/Admissions/EligibilityCriteria' },
      { label: 'Loans & Scholarships', href: 'https://nu.edu.pk/Admissions/Scholarship' },
    ],
  },
  {
    label: 'Departments',
    href: '/departments/computer-science/',
    children: [
      {
        label: 'Computer Engineering',
        href: off('ce-faculty'),
        children: [{ label: 'Faculty Members', href: off('ce-faculty') }],
      },
      {
        label: 'Computer Science',
        href: '/departments/computer-science/',
        children: [
          { label: 'Faculty Members', href: off('cs-faculty/') },
          { label: 'Degrees offered CS', href: '/departments/computer-science/' },
        ],
      },
      {
        label: 'Electrical Engineering',
        href: '/departments/electrical-engineering/',
        children: [
          { label: 'Faculty Members', href: off('ee-faculty/') },
          { label: 'Outcome Based Education', href: off('outcome_based_education') },
          { label: 'CPD Activities', href: off('cpd-activities/') },
          { label: 'Degrees offered', href: '/departments/electrical-engineering/' },
        ],
      },
      {
        label: 'Science & Humanities',
        href: off('sh-faculty/'),
        children: [{ label: 'Faculty Members', href: off('sh-faculty/') }],
      },
      { label: 'HEC Approved Faculty', href: off('hec-faculty/') },
    ],
  },
  {
    label: 'Research',
    href: off('CiRL/'),
    children: [
      { label: 'CiRL', href: off('CiRL/') },
      { label: 'NUSys', href: off('nusys/') },
      { label: 'HPC Facility', href: 'http://121.52.146.108/' },
      { label: 'CoCL', href: off('coCL/index.php') },
    ],
  },
  {
    label: 'Student',
    href: '/student/hostel/',
    children: [
      { label: 'Campus Hostel', href: '/student/hostel/' },
      { label: 'Final Year Project', href: off('final_year_project/') },
      { label: 'Notice Board', href: off('noticeboard/') },
      { label: 'Societies', href: off('societies/') },
      { label: 'Code of Conduct', href: off('code-of-conduct/') },
      { label: 'Academic Calendar', href: off('academic-calendar/') },
      { label: 'Dean List', href: 'http://nu.edu.pk/Campus/Peshawar/DeanLists' },
      { label: 'Academic Rules', href: 'http://nu.edu.pk/Student/Rules' },
      { label: 'Academic Grading', href: 'http://nu.edu.pk/Student/Grading' },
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
