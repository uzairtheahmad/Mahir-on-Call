// Homepage content, mirrored from pwr.nu.edu.pk.
import slider1 from '../assets/home/slider-1.jpg';
import slider2 from '../assets/home/slider-2.jpg';
import newsZong from '../assets/home/news/zong-student-packages.jpeg';
import newsShakeel from '../assets/home/news/abdul-shakeel-phd-defence.jpg';
import newsFaana from '../assets/home/news/faana-visit.jpg';
import newsAsad from '../assets/home/news/asad-khan-phd-defence.jpg';
import newsSuleman from '../assets/home/news/suleman-mir-phd-defence.jpg';
import prog1 from '../assets/home/programs/program-1.jpg';
import prog2 from '../assets/home/programs/program-2.jpg';
import prog3 from '../assets/home/programs/program-3.jpg';
import prog4 from '../assets/home/programs/program-4.jpg';
import acm from '../assets/home/societies/acm.jpg';
import fes from '../assets/home/societies/fes.jpg';
import hope from '../assets/home/societies/hope.jpg';
import msp from '../assets/home/societies/msp.jpg';
import quran from '../assets/home/societies/quran.jpg';
import wakeup from '../assets/home/societies/wakeup.jpg';
import ieee from '../assets/home/societies/ieee.jpg';
import { OFFICIAL } from './site';

export const SLIDES = [
  {
    image: slider1,
    title: 'Premier University',
    subtitle: 'Provide world class educational environment',
    text: 'Renowned for quality and impact of its students in the development of local software and other industries.',
    align: 'left' as const,
  },
  {
    image: slider2,
    title: 'Thousands of Graduates',
    subtitle: 'Serving Across the World',
    text: '',
    align: 'right' as const,
  },
];

export const FEATURES = [
  {
    icon: 'users',
    title: 'Experienced Faculty',
    text: 'Most of faculty at FAST PWR are PhD holders achieving their doctorate from well known universities. They are professionals who have the ability to develop relationships with their students, engages them in learning and are committed to the success of their students.',
  },
  {
    icon: 'note',
    title: 'Advanced Courses',
    text: 'FAST specializes in providing modern and updated course content that is based on latest technology and innovations. Major focus of the course is not to learn theory but to implement it in real life applications. Simply putting it, if quality education is an art then FAST is Picasso of it.',
  },
  {
    icon: 'monitor',
    title: 'High-Tech Labs',
    text: 'Here at FAST we have labs equipped with latest tech which enables students to learn on any platform. The lab management maintains every system and the internet service is available 24/7.',
  },
];

export const WELCOME = {
  lead: 'The FAST-NUCES Peshawar campus was established in 2001.',
  paragraphs: [
    'The National University of Computer & Emerging Sciences has the honor of being the first multi-campus private sector university set up under the Federal Charter granted by the Ordinance No. XXIII of 2000, dated July 01, 2000.',
    'It is housed in a purposed built impressive building, which has an architectural design similar of the Lahore and Karachi campus. The green, well maintained lawns that surround the building add to the scenic beauty of the whole setup. The Campus covers an area of 4 acres and is located in the Industrial Estate, Hayatabad.',
  ],
};

const news = (id: number) => `${OFFICIAL}/news-detail/?news-detail=${id}`;
export const NEWS = [
  {
    title: 'Discount on Zong Packages for Students',
    excerpt: 'CMPak Zong brings exclusive, discounted postpaid bundles tailored specifically for FAST-NU…',
    date: '2026-09-03',
    image: newsZong,
    href: news(115),
  },
  {
    title: 'CM Undergraduate Scholarship Program (Extension)',
    excerpt: 'The Punjab Chief Minister Honhaar Scholarship Program is now available for newly enrolled…',
    date: '2024-10-03',
    image: null,
    href: news(113),
  },
  {
    title: 'Mr. Abdul Shakeel on successfully defending his PhD',
    excerpt: 'The public defence of Mr. Abdul Shakeel under the supervision of Dr. Hamid Khan was held…',
    date: '2021-11-12',
    image: newsShakeel,
    href: news(112),
  },
  {
    title: 'FAANA visited Peshawar Campus',
    excerpt: 'Mr. Rafaeel Akbar Chaudhry, President FAST-NU Alumni Association, North America (FAANA)…',
    date: '2021-12-01',
    image: newsFaana,
    href: news(111),
  },
  {
    title: 'Mr. Asad Khan on successfully defending his PhD',
    excerpt: 'Congratulations Mr. Asad Khan on successfully defending his PhD thesis titled “Detection…',
    date: '2021-12-03',
    image: newsAsad,
    href: news(110),
  },
  {
    title: 'Mr. Suleman Mir successfully defends PhD',
    excerpt: 'Congratulations Mr. Suleman Mir on successfully defending his PhD thesis titled “Spectrum…',
    date: '2021-12-10',
    image: newsSuleman,
    href: news(109),
  },
];

export const FUNFACTS = [
  { icon: 'study', value: 1344, label: 'Graduate Students' },
  { icon: 'note', value: 9, label: 'Our Offered Programs' },
  { icon: 'users', value: 41, label: 'Our Faculty' },
  { icon: 'cup', value: 93, label: 'Achievements' },
];

const event = (id: number) => `${OFFICIAL}/upcoming-event-detail/?event_detail=${id}`;
export const EVENTS = [
  { title: 'Quality Assurance in Higher Education Institutions Seminar', date: '2015-06-01', venue: 'QEC-PWR', text: 'QEC-PWR arranged a seminar on…', href: event(187) },
  { title: 'Outcome-Based Education Seminar', date: '2015-07-29', venue: 'QEC-PWR', text: 'QEC-PWR arranged a seminar on…', href: event(186) },
  { title: 'Outcome-Based Education Workshop – EE Department (2nd Sequel)', date: '2015-09-19', venue: 'QEC-PWR', text: 'QEC-PWR arranged 2nd sequel of…', href: event(185) },
  { title: 'Teaching & Assessment Methods based on OBE – EE Department', date: '2016-10-14', venue: 'QEC-PWR', text: 'QEC-PWR arranged a workshop on…', href: event(184) },
];

export const WHY = [
  'Founded as a Federally Chartered University in July 2000, the National University of Computer and Emerging Sciences is a premiere University of Pakistan, renowned for quality and impact of its students in the development of local software and other industries. The university has five modern campuses at Karachi, Lahore, Islamabad, Peshawar and Chiniot-Faisalabad. These campuses provide world class educational environment and recreational facilities to about over 11,000 students, around one quarter are female and over 500 skilled faculty members.',
  'Research wings of the university are well recognized, nationally and internationally. They are embarked upon cutting edge research having direct impact on the social, economic and technological needs of Pakistan. Our vision is to become a globally recognized research university of Pakistan within the next decade.',
];

export const VIDEO = {
  // Facebook video embedded on the official homepage ("Admissions 2021").
  facebookEmbed:
    'https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fweb.facebook.com%2FFASTPWROfficial%2Fvideos%2F573344313677718%2F&show_text=false&width=560&t=0',
  tourYoutubeId: 'fXq-P9wgfLM',
};

export const PROGRAMS = [
  { level: 'BS', title: 'Computer Science', text: 'Impart in-depth understanding of Computer Science field according to international standards.', href: '/departments/computer-science/', image: prog1 },
  { level: 'BS', title: 'Software Engineering', text: 'Apply Software Engineering principles & best practices across every phase of the Software Development Life Cycle.', href: '/departments/software-engineering/', image: prog3 },
  { level: 'MS', title: 'Data Science', text: 'This program equips students to transform data into actionable insights that enable one to make…', href: 'http://nu.edu.pk/Program/MS(DS)', image: prog4 },
  { level: 'MS', title: 'Computer Science', text: 'The MS (Computer Science) comprises of both course work as well as research component.', href: 'http://nu.edu.pk/Program/MS(CS)', image: prog1 },
  { level: 'MS', title: 'Electrical Engineering', text: 'This program prepares a graduate in Electrical Engineering to acquire expertise in a…', href: 'http://nu.edu.pk/Program/MS(EE)', image: prog2 },
  { level: 'PhD', title: 'Computer Science', text: 'The PhD program requires candidates to undertake a number of graduate level…', href: 'http://nu.edu.pk/Program/PhD(CS)', image: prog1 },
  { level: 'PhD', title: 'Electrical Engineering', text: 'The PhD program requires candidates to undertake a number of graduate level…', href: 'http://nu.edu.pk/Program/PhD(EE)', image: prog2 },
];

// Alumni quotes, verbatim from the official homepage (outdated 2020 admission notices removed).
export const TESTIMONIALS = [
  { name: "Asad Ullah Khan", batch: "Batch 16 (EE)", quote: "FAST NUCES, Peshawar Campus Alumni, Asad Ullah Khan (Batch 16 - EE). Currently working as a Financial Consultant at SilkBank Islamic Branch. His message for FASTians: \"I want to start by sharing the lesson I learned from what I experienced on my journey from the days as a student to where I am right now. “Never be dishearten or lose hope in what's happening at the moment. Think about what you can do to improve your future\" these words might seem boring but trust me they really kept me going. Studying Engineering doesn't mean you're bound to work in the engineering field only. There are endless opportunities for young graduates. I urge you all to keep working hard and have faith.\"" },
  { name: "Saifullah Khan Durrani", batch: "Batch 11 (EE)", quote: "FAST NUCES, Peshawar Campus Alumni, Saifullah Khan Durrani. Currently, working in Careem as a Training and deployment coordinator. His message for FASTians: \"It is our inbuilt desire to be successful and to proceed forward consistently. Consistency in work is what really is important. I started working towards my future during the graduation period by being active in societies as I was the media head of IEEE and WIE. This has helped me a lot in my practical life and groomed me to be more responsible and disciplined with good leadership qualities.\"" },
  { name: "Muhammad", batch: "Batch 10 (BSCS)", quote: "Meet Muhammad graduated from FAST-NU Peshawar Campus in 2009. Currently, He is working as a Senior IT Auditor, KPMG Dublin, Ireland. Previously he worked for Deloitte Islamabad as an Assistant Manager IT Audit." },
  { name: "Farwa Zaki", batch: "Batch 12 (BSCS)", quote: "Hi, I am Farwa Zaki. CS graduate of Batch 12. Currently, I am working as a Data Analyst in Telenor Pakistan. My message for FASTians is, \"The best way to predict the future is to create it.\"" },
  { name: "Mustafa Toufiq", batch: "Batch 15 (BSCS)", quote: "Mustafa Toufiq, Batch 15 graduate of the Computer Science Department. Now he is working in the IT Department of Allied Bank Head Office Lahore as Sr.Officer Data Architect & Integration. His Experience at Peshawar Campus: \"The journey I have made in FAST, Peshawar Campus is something I will never forget. Many of our proudest moments, our greatest achievements and our lasting memories are drawn from our University days.\" His Message for Current Students: \"There's nothing you can't achieve just believe in yourself, dream big, work hard, stay focused and surround yourself with good people\"" },
  { name: "Rahila Syed", batch: "Batch 12 (BSCS)", quote: "Rahila Syed Batch 12, Computer Science. Currently, she is working as Microsoft Dynamics 365 Business Central & Microsoft Dynamics NAV Technical Consultant at Synergy-IT Pakistan. Her Message for the students is \"There are no secrets to success. It is the result of preparation, hard work, and learning from failure.\"" },
  { name: "Kaleem Nawaz Khan", batch: "Batch 11 (BSCS)", quote: "Kaleem Nawaz Khan received BS, M.S degrees all with distinctions in computer science from Peshawar Campus in 2015 and in 2018, respectively. “My memories of FAST are of learning, polishing skills, and developing a network of a few awesome friends. I have spent a golden 8 years of my life at FAST Peshawar, both as a student as well as a teacher. A short message for all the youngsters at FAST, \"Working hard is important. But there is something that matters even more: believing in yourself.”" },
  { name: "Qazi Muhammad Shakir Ullah", batch: "Batch 17 (BSEE)", quote: "I am Flying Officer Qazi Muhammad Shakir Ullah. Graduated in 2017 from the FAST-NU Peshawar campus with a degree in Electrical Engineering. To my juniors: \"I lost 38kgs in a span of approximately 1 year before joining PAF. So nothing is impossible if you're dedicated and committed to your goal. Also, respect your parents and your teachers since they're the ones who selflessly wish the best for you.\" Good luck!" },
];

export const SOCIETIES = [
  { name: 'ACM Student Chapter', image: acm },
  { name: 'FAST Entrepreneurship Society', image: fes },
  { name: 'FAST Hope Society', image: hope },
  { name: 'Microsoft Student Partner Society', image: msp },
  { name: 'FAST Quran Society', image: quran },
  { name: 'FAST Wake Up Society', image: wakeup },
  { name: 'IEEE NUCES Peshawar', image: ieee },
];

export const CTA = {
  text: 'Application For FAST-NUCES Incubation Center Peshawar are open now!',
  href: 'https://docs.google.com/forms/d/164qyaunUJ7Y90WTKToBZz6A_UvjDZmQ3VaEMtkdb0Q0/viewform',
};
