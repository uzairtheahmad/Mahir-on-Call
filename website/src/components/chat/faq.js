// Pre-written answers Mahir gives instantly (no server needed), with follow-up
// questions so the conversation can keep going.
//
// Sources: Mahir's knowledge base (the project's ChromaDB, built from admission
// office Q&A) cross-checked against the official pages on nu.edu.pk and
// pwr.nu.edu.pk as of 20 Dec 2026. Where they disagreed, the official page won.
// Keep answers short: 1-3 sentences and one link.

export const FAQ = {
    // ── Starter questions (shown when the chat opens) ─────────────────────────
    'requirements-ur': {
        q: 'FAST University undergraduate admissions requirements kiya hai?',
        a: 'BS Computer Science, Software Engineering aur AI ke liye Matric mein kam az kam **60%** aur FSc/ICS (Mathematics ke saath) mein **50%** marks chahiye. BS Computer Engineering ke liye FSc mein bhi **60%** zaroori hai. Iske ilawa aik admission test dena hota hai: FAST-NUCES test, SAT ya NTS NAT. [Eligibility criteria](https://nu.edu.pk/Admissions/EligibilityCriteria)',
        next: ['merit', 'tests', 'apply'],
        keys: ['requirement', 'requirements', 'eligibility', 'eligible', 'criteria', 'zaroori', 'marks'],
    },
    'hostel-ur': {
        q: 'Kya FAST University mein on-campus hostel facility maujood hai?',
        a: 'Ji haan. Peshawar campus mein on-campus hostel hai, lekin **sirf male students** ke liye. Seats first-come, first-served milti hain aur un students ko tarjeeh di jati hai jinhon ne Peshawar ko pehli preference rakha. Girls ke liye qareeb private hostels ki list maujood hai. [Hostel details](/student/hostel/)',
        next: ['hostel-apply', 'hostel-girls', 'transport'],
        keys: ['hostel', 'hostal', 'rihaish', 'accommodation', 'room', 'boarding'],
    },
    'fees-ur': {
        q: 'BS program ke fees structure kiya hai?',
        a: 'BS ki tuition fee **Rs 12,000 per credit hour** hai (2026-27). Admission ke waqt **Rs 30,000** admission fee (aik dafa) aur **Rs 20,000** refundable security deposit, aur har semester **Rs 2,500** Student Activities Fund. [Fee structure](/admissions/fee-structure/)',
        next: ['semester-cost', 'installments', 'scholarships'],
        keys: ['fee', 'fees', 'tuition', 'cost', 'charges', 'kitni', 'paise', 'credit hour'],
    },

    // ── Admissions ─────────────────────────────────────────────────────────────
    eligibility: {
        q: 'What marks do I need for BS admission?',
        a: 'Computing programs (CS, SE, AI) need at least **60% in Matric** and **50% in FSc/ICS** with Mathematics. Pre-medical students who passed additional Maths can also apply. Computer Engineering needs **60% in both**. [Eligibility](https://nu.edu.pk/Admissions/EligibilityCriteria)',
        next: ['merit', 'tests', 'premed'],
        keys: ['marks', 'eligibility', 'eligible', 'percentage', 'minimum', 'requirement'],
    },
    premed: {
        q: 'Can pre-medical students apply for computing programs?',
        a: 'Yes. Pre-medical students who have passed **additional Mathematics** (or are awaiting its result) can apply for BS computing programs like CS, SE and AI.',
        next: ['eligibility', 'tests', 'programs'],
        keys: ['pre-medical', 'premedical', 'pre medical', 'medical', 'biology', 'additional math'],
    },
    merit: {
        q: 'How is the merit calculated?',
        a: 'For computing programs: **admission test 50%**, FSc 40%, Matric 10%. For Computer Engineering: test 33%, FSc 50%, Matric 17%. The university sets the cut-off each year.',
        next: ['tests', 'schedule', 'apply'],
        keys: ['merit', 'aggregate', 'weightage', 'formula', 'calculate', 'closing'],
    },
    tests: {
        q: 'Which admission tests are accepted?',
        a: 'Pick one: the **FAST-NUCES admission test**, **SAT**, or **NTS NAT** (NAT-ICS or NAT-IE for computing, NAT-IE for engineering). NTS tests taken for specific universities are not accepted.',
        next: ['merit', 'schedule', 'apply'],
        keys: ['test', 'nts', 'nat', 'sat', 'entry test', 'exam'],
    },
    apply: {
        q: 'How do I apply?',
        a: 'Apply online only: fill in the form, note your **ARN** (Application Reference Number), pay the application fee at the bank, then print your admit card with your test roll number. [Admissions portal](https://admissions.nu.edu.pk)',
        next: ['schedule', 'documents', 'tests'],
        keys: ['apply', 'application', 'form', 'register', 'online', 'arn', 'admit card'],
    },
    schedule: {
        q: 'When are the next admissions?',
        a: 'Spring 2027 (tentative): applications **Dec 4 – Jan 2**, test **Jan 9**, merit list **Jan 11**, classes start **Jan 18**. [Admission schedule](/admissions/schedule/)',
        next: ['apply', 'documents', 'orientation'],
        keys: ['schedule', 'date', 'dates', 'deadline', 'last date', 'when', 'spring', 'fall'],
    },
    documents: {
        q: 'What documents do I need for admission?',
        a: 'Originals and copies of your Matric/O-Level and FSc/A-Level certificates (with IBCC equivalence for O/A Levels), your SAT or NTS result if used, CNIC or B-Form, passport-size photos, your offer letter and the paid fee challan.',
        next: ['fees', 'hostel-apply', 'orientation'],
        keys: ['document', 'documents', 'certificate', 'papers', 'ibcc', 'original'],
    },
    programs: {
        q: 'Which programs are offered at Peshawar?',
        a: '**BS:** Computer Science, Software Engineering, Artificial Intelligence, Computer Engineering. **MS:** Computer Science, Data Science. **PhD:** Computer Science. [Degree programs](/admissions/degree-programs/)',
        next: ['duration', 'eligibility', 'ms'],
        keys: ['program', 'programs', 'degree', 'degrees', 'courses', 'offer', 'bscs', 'software', 'artificial', 'ai', 'computer engineering'],
    },
    duration: {
        q: 'How long is a BS degree?',
        a: 'Four years of full-time study, split into **eight semesters**.',
        next: ['semester-cost', 'attendance', 'programs'],
        keys: ['duration', 'years', 'how long', 'semesters'],
    },
    ms: {
        q: 'What do I need for MS admission?',
        a: 'A 16-year computing degree with at least **60% or CGPA 2.00**, plus the **HAT-1** or NU admission test. Merit is 50% test and 50% bachelor’s record. [Eligibility](https://nu.edu.pk/Admissions/EligibilityCriteria)',
        next: ['programs', 'fees', 'scholarships'],
        keys: ['ms', 'masters', 'master', 'mphil', 'graduate', 'hat', 'gat'],
    },
    transfer: {
        q: 'Can I change my campus or program later?',
        a: 'A campus transfer is possible after completing **at least two semesters**, subject to conditions (transfer fee Rs 5,000). Changing your degree program needs a fresh admission on merit.',
        next: ['gpa', 'attendance', 'programs'],
        keys: ['transfer', 'change', 'migration', 'switch', 'shift'],
    },

    // ── Fees & money ───────────────────────────────────────────────────────────
    fees: {
        q: 'What is the BS fee structure?',
        a: 'Tuition is **Rs 12,000 per credit hour** (2026-27). At admission you also pay a one-time **Rs 30,000** admission fee and a refundable **Rs 20,000** security deposit, plus **Rs 2,500** per semester for the Student Activities Fund. [Fee structure](/admissions/fee-structure/)',
        next: ['semester-cost', 'installments', 'scholarships'],
        keys: ['fee', 'fees', 'tuition', 'cost', 'charges', 'price'],
    },
    'semester-cost': {
        q: 'How much does one semester cost?',
        a: 'It depends on your credit hours. For example, **17 credit hours × Rs 12,000 = Rs 204,000** in tuition, plus Rs 2,500 for the Student Activities Fund.',
        next: ['installments', 'scholarships', 'refund'],
        keys: ['semester fee', 'per semester', 'one semester', 'total fee', 'how much'],
    },
    installments: {
        q: 'Can I pay the fee in installments?',
        a: 'No. Tuition is paid **in full before each semester**; the university doesn’t offer installment plans. Students who need help can apply for scholarships or interest-free loans.',
        next: ['scholarships', 'loan', 'refund'],
        keys: ['installment', 'installments', 'qist', 'monthly', 'pay later'],
    },
    refund: {
        q: 'What is the fee refund policy?',
        a: 'The admission fee is non-refundable; the security deposit is returned when you finish. Tuition: **100%** back within 10 days of classes starting, 80% by day 15, 60% by day 20, 50% by day 30, nothing after.',
        next: ['installments', 'transfer', 'fees'],
        keys: ['refund', 'return', 'wapas', 'withdraw', 'cancel'],
    },
    scholarships: {
        q: 'Are scholarships available?',
        a: 'Yes. **Merit scholarships** (full tuition) go to the top three of each board and of each campus’s NU merit list, kept with a semester GPA of 3.0+. There are also interest-free study loans and external ones like PEEF and the PM’s ICT scholarship. [Scholarships](https://nu.edu.pk/Admissions/Scholarship)',
        next: ['loan', 'installments', 'gpa'],
        keys: ['scholarship', 'scholarships', 'financial aid', 'aid', 'free', 'peef', 'merit scholarship'],
    },
    loan: {
        q: 'How do I get financial help?',
        a: 'FAST offers **interest-free study loans** for bright students who can’t afford the fee, and Ihsan Trust offers Qarz-e-Hasna. New students pay the first semester in full; aid is decided on need and academic performance.',
        next: ['scholarships', 'installments', 'contact'],
        keys: ['loan', 'qarz', 'need based', 'need-based', 'financial', 'afford', 'poor'],
    },

    // ── Hostel & campus life ──────────────────────────────────────────────────
    hostel: {
        q: 'Is there a hostel on campus?',
        a: 'Yes, but on-campus hostels are for **male students only**. Seats are first-come, first-served, with priority for students who chose Peshawar as their first campus. [Hostel details](/student/hostel/)',
        next: ['hostel-apply', 'hostel-girls', 'transport'],
        keys: ['hostel', 'accommodation', 'room', 'dorm', 'boarding'],
    },
    'hostel-apply': {
        q: 'How do I apply for the hostel?',
        a: 'Submit the Hostel Allocation Request on the [hostel page](/student/hostel/). Once your status shows **Room Allocated**, email the signed form, CNIC/B-Form, bank draft and a photo to **hostel@pwr.nu.edu.pk** and courier the originals to campus.',
        next: ['hostel-girls', 'transport', 'documents'],
        keys: ['hostel apply', 'hostel form', 'allocation', 'room allocated', 'hostel challan'],
    },
    'hostel-girls': {
        q: 'Is there a hostel for female students?',
        a: 'Not on campus. Female students can choose from the **private hostels** near campus listed on the [hostel page](/student/hostel/), with contacts and rates.',
        next: ['transport', 'location', 'hostel-apply'],
        keys: ['girls', 'female', 'women', 'ladies', 'girls hostel'],
    },
    transport: {
        q: 'Does the campus provide transport?',
        a: 'Yes. University buses pick up and drop students from selected points across **Peshawar city**, on a self-finance basis. They don’t cover areas outside the city.',
        next: ['location', 'facilities', 'hostel'],
        keys: ['transport', 'bus', 'buses', 'pick', 'drop', 'van', 'point'],
    },
    facilities: {
        q: 'What facilities does the campus have?',
        a: 'Air-conditioned cafeteria, campus-wide Wi-Fi, computer labs, an e-library, projector-equipped classrooms, and a sports area with basketball, volleyball, badminton, table tennis and futsal. [Campus facilities](/campus-facilities/)',
        next: ['library', 'societies', 'transport'],
        keys: ['facilities', 'facility', 'cafeteria', 'wifi', 'labs', 'sports', 'gym'],
    },
    library: {
        q: 'What does the library offer?',
        a: 'Course and reference books, an online catalogue with inter-campus book loans, the **HEC Digital Library** of journals and e-books, and a network server with course slides and past FYPs. [Library](/library/)',
        next: ['facilities', 'societies', 'programs'],
        keys: ['library', 'books', 'journals', 'digital library'],
    },
    societies: {
        q: 'Which student societies are there?',
        a: 'ACM Student Chapter, IEEE NUCES Peshawar, Microsoft Student Partners, FAST Entrepreneurship Society, FAST Hope Society, FAST Quran Society and FAST Wake Up Society.',
        next: ['facilities', 'orientation', 'about-mahir'],
        keys: ['society', 'societies', 'club', 'clubs', 'acm', 'ieee', 'extracurricular'],
    },
    orientation: {
        q: 'When do classes start for new students?',
        a: 'For Spring 2027, classes start on **Jan 18**, after admission formalities on Jan 13–15. Watch your admission portal and email for orientation details.',
        next: ['documents', 'hostel', 'attendance'],
        keys: ['orientation', 'classes start', 'first day', 'commencement', 'start'],
    },

    // ── Academic rules ────────────────────────────────────────────────────────
    attendance: {
        q: 'What is the attendance requirement?',
        a: 'At least **80%** in undergraduate courses (75% for graduate). Below that you can’t sit the final exam and get an **FA** grade.',
        next: ['gpa', 'transfer', 'duration'],
        keys: ['attendance', 'absent', 'absence', 'short attendance'],
    },
    gpa: {
        q: 'What CGPA do I need to stay in good standing?',
        a: 'BS students need a CGPA of at least **2.00** (MS 2.50, PhD 3.00). Falling below gives an academic warning, and repeated warnings can lead to dismissal.',
        next: ['attendance', 'scholarships', 'transfer'],
        keys: ['cgpa', 'gpa', 'warning', 'probation', 'grades', 'grading', 'dismiss'],
    },

    // ── Contact & about ───────────────────────────────────────────────────────
    location: {
        q: 'Where is the campus?',
        a: '**160 Industrial Estate, Hayatabad, Peshawar.** [Open in Google Maps](https://maps.google.com/?q=FAST+NUCES+Peshawar+Campus)',
        next: ['transport', 'contact', 'facilities'],
        keys: ['where', 'location', 'address', 'map', 'kahan', 'hayatabad', 'directions'],
    },
    contact: {
        q: 'How can I contact the admissions office?',
        a: 'Call **+92 (0)91 111 128 128** (Mon–Fri, 8:00–17:00) or email **admissions.pwr@nu.edu.pk**. [Contact page](/contact/)',
        next: ['location', 'apply', 'about-mahir'],
        keys: ['contact', 'phone', 'call', 'email', 'number', 'office', 'helpline'],
    },
    'about-mahir': {
        q: 'Who built Mahir?',
        a: 'Mahir on Call is a Final Year Project by [Uzair Ahmad](https://uzairahmad.dev) (Project Lead), [Arsalan Mateen](https://www.linkedin.com/in/arsalanmateen/) and [Muhammad Sohaib](https://www.linkedin.com/in/muhammad-sohaib-khan-5b6b1b255/). It isn’t an official FAST-NUCES service. [About the project](/about/)',
        next: ['programs', 'fees', 'eligibility'],
        keys: ['mahir', 'who made', 'who built', 'built you', 'made you', 'who are you', 'developer'],
    },
}

export const STARTERS = ['requirements-ur', 'hostel-ur', 'fees-ur']

const QUESTION_TO_ID = new Map(Object.entries(FAQ).map(([id, f]) => [f.q.toLowerCase(), id]))

/** The FAQ id for a question typed exactly as one of ours, if any. */
export function exactFaq(text) {
    return QUESTION_TO_ID.get((text || '').trim().toLowerCase()) || null
}

/** Best keyword match for free text, or null if nothing fits well enough. */
export function matchFaq(text) {
    const t = ` ${(text || '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ')} `
    let best = null
    let bestScore = 0
    for (const [id, f] of Object.entries(FAQ)) {
        let score = 0
        for (const k of f.keys) {
            if (t.includes(` ${k} `) || (k.length > 4 && t.includes(k))) score += k.includes(' ') ? 3 : 2
        }
        if (score > bestScore) {
            best = id
            bestScore = score
        }
    }
    return bestScore >= 2 ? best : null
}

/**
 * Up to `count` follow-up questions: this answer's own suggestions first, then
 * other topics, skipping anything already asked so the chat keeps moving.
 */
export function pickFollowUps(fromId, asked, count = 3) {
    const pool = []
    const add = (id) => {
        if (FAQ[id] && !asked.has(id) && id !== fromId && !pool.includes(id)) pool.push(id)
    }
    ;(FAQ[fromId]?.next || []).forEach(add)
    const rest = Object.keys(FAQ).filter((id) => !STARTERS.includes(id))
    // Rotate through the remaining topics in a stable but varied order.
    const offset = (asked.size * 7) % rest.length
    rest.slice(offset).concat(rest.slice(0, offset)).forEach(add)
    if (pool.length < count) {
        // Everything has been asked: start the loop again with this answer's suggestions.
        ;(FAQ[fromId]?.next || []).forEach((id) => FAQ[id] && !pool.includes(id) && pool.push(id))
    }
    return pool.slice(0, count)
}
