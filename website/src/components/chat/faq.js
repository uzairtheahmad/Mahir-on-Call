// Pre-written answers Mahir gives instantly (no server needed), in English,
// Roman Urdu and Urdu, with follow-up questions so the conversation keeps going.
//
// Sources: Mahir's knowledge base (the project's ChromaDB, built from admission
// office Q&A) cross-checked against the official pages on nu.edu.pk and
// pwr.nu.edu.pk as of 20 Dec 2026. Where they disagreed, the official page won.
// Keep answers short: 1-3 sentences and one link.

export const LANGUAGES = [
    { id: 'en', label: 'English', short: 'EN' },
    { id: 'roman', label: 'Roman Urdu', short: 'Roman' },
    { id: 'ur', label: 'اردو', short: 'اردو' },
]
export const DEFAULT_LANG = 'en'

const L = {
    eligibility: 'https://nu.edu.pk/Admissions/EligibilityCriteria',
    scholarship: 'https://nu.edu.pk/Admissions/Scholarship',
    portal: 'https://admissions.nu.edu.pk',
    maps: 'https://maps.google.com/?q=FAST+NUCES+Peshawar+Campus',
    uzair: 'https://uzairahmad.dev',
    arsalan: 'https://www.linkedin.com/in/arsalanmateen/',
    sohaib: 'https://www.linkedin.com/in/muhammad-sohaib-khan-5b6b1b255/',
}

export const FAQ = {
    // ── Admissions ─────────────────────────────────────────────────────────────
    eligibility: {
        en: {
            q: 'What are the requirements for BS admission?',
            a: `Computing programs (CS, SE, AI) need at least **60% in Matric** and **50% in FSc/ICS** with Mathematics. Computer Engineering needs **60% in both**. You also take one admission test: the FAST-NUCES test, SAT or NTS NAT. [Eligibility criteria](${L.eligibility})`,
        },
        roman: {
            q: 'FAST University undergraduate admissions requirements kiya hai?',
            a: `BS Computer Science, Software Engineering aur AI ke liye Matric mein kam az kam **60%** aur FSc/ICS (Mathematics ke saath) mein **50%** marks chahiye. BS Computer Engineering ke liye FSc mein bhi **60%** zaroori hai. Iske ilawa aik admission test dena hota hai: FAST-NUCES test, SAT ya NTS NAT. [Eligibility criteria](${L.eligibility})`,
        },
        ur: {
            q: 'فاسٹ یونیورسٹی میں انڈرگریجویٹ داخلے کی شرائط کیا ہیں؟',
            a: `بی ایس کمپیوٹر سائنس، سافٹ ویئر انجینئرنگ اور آرٹیفیشل انٹیلیجنس کے لیے میٹرک میں کم از کم **60 فیصد** اور ایف ایس سی/آئی سی ایس (ریاضی کے ساتھ) میں **50 فیصد** نمبر ضروری ہیں۔ بی ایس کمپیوٹر انجینئرنگ کے لیے ایف ایس سی میں بھی **60 فیصد** درکار ہیں۔ اس کے علاوہ ایک داخلہ ٹیسٹ دینا ہوتا ہے: فاسٹ کا ٹیسٹ، SAT یا NTS NAT۔ [اہلیت کا معیار](${L.eligibility})`,
        },
        next: ['merit', 'tests', 'premed'],
        keys: ['requirement', 'requirements', 'eligibility', 'eligible', 'criteria', 'zaroori', 'marks', 'percentage', 'minimum', 'شرائط', 'اہلیت', 'نمبر'],
    },
    premed: {
        en: {
            q: 'Can pre-medical students apply for computing programs?',
            a: 'Yes. Pre-medical students who have passed **additional Mathematics** (or are awaiting its result) can apply for BS computing programs like CS, SE and AI.',
        },
        roman: {
            q: 'Kya pre-medical students computing programs mein apply kar sakte hain?',
            a: 'Ji haan. Jin pre-medical students ne **additional Mathematics** pass ki hai (ya result ka intezar hai), woh BS CS, SE aur AI jaise computing programs mein apply kar sakte hain.',
        },
        ur: {
            q: 'کیا پری میڈیکل طلباء کمپیوٹنگ پروگرامز میں داخلہ لے سکتے ہیں؟',
            a: 'جی ہاں۔ جن پری میڈیکل طلباء نے **اضافی ریاضی** پاس کی ہے (یا نتیجے کا انتظار ہے)، وہ بی ایس کمپیوٹر سائنس، سافٹ ویئر انجینئرنگ اور اے آئی جیسے کمپیوٹنگ پروگرامز کے لیے درخواست دے سکتے ہیں۔',
        },
        next: ['eligibility', 'tests', 'programs'],
        keys: ['pre-medical', 'premedical', 'pre medical', 'medical', 'biology', 'additional math', 'پری میڈیکل', 'میڈیکل'],
    },
    merit: {
        en: {
            q: 'How is the merit calculated?',
            a: 'For computing programs: **admission test 50%**, FSc 40%, Matric 10%. For Computer Engineering: test 33%, FSc 50%, Matric 17%. The university sets the cut-off each year.',
        },
        roman: {
            q: 'Merit kaise calculate hota hai?',
            a: 'Computing programs ke liye: **admission test 50%**, FSc 40%, Matric 10%. Computer Engineering ke liye: test 33%, FSc 50%, Matric 17%. Closing merit har saal university tay karti hai.',
        },
        ur: {
            q: 'میرٹ کیسے نکالا جاتا ہے؟',
            a: 'کمپیوٹنگ پروگرامز کے لیے: **داخلہ ٹیسٹ 50 فیصد**، ایف ایس سی 40 فیصد، میٹرک 10 فیصد۔ کمپیوٹر انجینئرنگ کے لیے: ٹیسٹ 33 فیصد، ایف ایس سی 50 فیصد، میٹرک 17 فیصد۔ کٹ آف ہر سال یونیورسٹی طے کرتی ہے۔',
        },
        next: ['tests', 'schedule', 'apply'],
        keys: ['merit', 'aggregate', 'weightage', 'formula', 'calculate', 'closing', 'میرٹ'],
    },
    tests: {
        en: {
            q: 'Which admission tests are accepted?',
            a: 'Pick one: the **FAST-NUCES admission test**, **SAT**, or **NTS NAT** (NAT-ICS or NAT-IE for computing, NAT-IE for engineering). NTS tests taken for specific universities are not accepted.',
        },
        roman: {
            q: 'Kaun se admission tests qabool hain?',
            a: 'Inme se koi aik: **FAST-NUCES admission test**, **SAT**, ya **NTS NAT** (computing ke liye NAT-ICS ya NAT-IE, engineering ke liye NAT-IE). Kisi khaas university ke liye diye gaye NTS tests qabool nahi.',
        },
        ur: {
            q: 'کون سے داخلہ ٹیسٹ قبول کیے جاتے ہیں؟',
            a: 'ان میں سے کوئی ایک: **فاسٹ کا داخلہ ٹیسٹ**، **SAT**، یا **NTS NAT** (کمپیوٹنگ کے لیے NAT-ICS یا NAT-IE، انجینئرنگ کے لیے NAT-IE)۔ کسی مخصوص یونیورسٹی کے لیے دیے گئے NTS ٹیسٹ قبول نہیں۔',
        },
        next: ['merit', 'schedule', 'apply'],
        keys: ['test', 'nts', 'nat', 'sat', 'entry test', 'exam', 'ٹیسٹ', 'امتحان'],
    },
    apply: {
        en: {
            q: 'How do I apply?',
            a: `Apply online only: fill in the form, note your **ARN** (Application Reference Number), pay the application fee at the bank, then print your admit card with your test roll number. [Admissions portal](${L.portal})`,
        },
        roman: {
            q: 'Apply kaise karein?',
            a: `Sirf online apply hota hai: form fill karein, apna **ARN** (Application Reference Number) note karein, bank mein application fee jama karwayein, phir test roll number wala admit card print karein. [Admissions portal](${L.portal})`,
        },
        ur: {
            q: 'داخلے کے لیے درخواست کیسے دیں؟',
            a: `درخواست صرف آن لائن دی جاتی ہے: فارم پُر کریں، اپنا **ARN** (ایپلیکیشن ریفرنس نمبر) نوٹ کریں، بینک میں درخواست فیس جمع کروائیں، پھر ٹیسٹ رول نمبر والا ایڈمٹ کارڈ پرنٹ کریں۔ [ایڈمیشن پورٹل](${L.portal})`,
        },
        next: ['schedule', 'documents', 'tests'],
        keys: ['apply', 'application', 'form', 'register', 'online', 'arn', 'admit card', 'درخواست', 'فارم'],
    },
    schedule: {
        en: {
            q: 'When are the next admissions?',
            a: 'Spring 2027 (tentative): applications **Dec 4 – Jan 2**, test **Jan 9**, merit list **Jan 11**, classes start **Jan 18**. [Admission schedule](/admissions/schedule/)',
        },
        roman: {
            q: 'Agle admissions kab hain?',
            a: 'Spring 2027 (tentative): applications **4 Dec – 2 Jan**, test **9 Jan**, merit list **11 Jan**, classes **18 Jan** se shuru. [Admission schedule](/admissions/schedule/)',
        },
        ur: {
            q: 'اگلے داخلے کب ہیں؟',
            a: 'اسپرنگ 2027 (متوقع): درخواستیں **4 دسمبر تا 2 جنوری**، ٹیسٹ **9 جنوری**، میرٹ لسٹ **11 جنوری**، کلاسز **18 جنوری** سے شروع۔ [داخلہ شیڈول](/admissions/schedule/)',
        },
        next: ['apply', 'documents', 'orientation'],
        keys: ['schedule', 'date', 'dates', 'deadline', 'last date', 'when', 'kab', 'spring', 'fall', 'شیڈول', 'تاریخ', 'کب'],
    },
    documents: {
        en: {
            q: 'What documents do I need for admission?',
            a: 'Originals and copies of your Matric/O-Level and FSc/A-Level certificates (with IBCC equivalence for O/A Levels), your SAT or NTS result if used, CNIC or B-Form, passport-size photos, your offer letter and the paid fee challan.',
        },
        roman: {
            q: 'Admission ke liye kaun se documents chahiye?',
            a: 'Matric/O-Level aur FSc/A-Level certificates ke originals aur copies (O/A Level ke liye IBCC equivalence), SAT ya NTS result agar use kiya, CNIC ya B-Form, passport size photos, offer letter aur paid fee challan.',
        },
        ur: {
            q: 'داخلے کے لیے کون سی دستاویزات درکار ہیں؟',
            a: 'میٹرک/او لیول اور ایف ایس سی/اے لیول کی اسناد کی اصل اور نقول (او/اے لیول کے لیے IBCC مساوی سرٹیفکیٹ)، اگر SAT یا NTS استعمال کیا ہو تو اس کا نتیجہ، شناختی کارڈ یا ب فارم، پاسپورٹ سائز تصاویر، آفر لیٹر اور ادا شدہ فیس چالان۔',
        },
        next: ['fees', 'hostel-apply', 'orientation'],
        keys: ['document', 'documents', 'certificate', 'papers', 'ibcc', 'original', 'دستاویزات', 'کاغذات'],
    },
    programs: {
        en: {
            q: 'Which programs are offered at Peshawar?',
            a: '**BS:** Computer Science, Software Engineering, Artificial Intelligence, Computer Engineering. **MS:** Computer Science, Data Science. **PhD:** Computer Science. [Degree programs](/admissions/degree-programs/)',
        },
        roman: {
            q: 'Peshawar campus mein kaun se programs hain?',
            a: '**BS:** Computer Science, Software Engineering, Artificial Intelligence, Computer Engineering. **MS:** Computer Science, Data Science. **PhD:** Computer Science. [Degree programs](/admissions/degree-programs/)',
        },
        ur: {
            q: 'پشاور کیمپس میں کون سے پروگرام پیش کیے جاتے ہیں؟',
            a: '**بی ایس:** کمپیوٹر سائنس، سافٹ ویئر انجینئرنگ، آرٹیفیشل انٹیلیجنس، کمپیوٹر انجینئرنگ۔ **ایم ایس:** کمپیوٹر سائنس، ڈیٹا سائنس۔ **پی ایچ ڈی:** کمپیوٹر سائنس۔ [ڈگری پروگرامز](/admissions/degree-programs/)',
        },
        next: ['duration', 'eligibility', 'ms'],
        keys: ['program', 'programs', 'degree', 'degrees', 'courses', 'offer', 'bscs', 'software', 'artificial', 'computer engineering', 'پروگرام', 'ڈگری'],
    },
    duration: {
        en: { q: 'How long is a BS degree?', a: 'Four years of full-time study, split into **eight semesters**.' },
        roman: { q: 'BS degree kitne saal ki hai?', a: 'Chaar saal ki full-time parhai, jo **aath semesters** mein taqseem hai.' },
        ur: { q: 'بی ایس ڈگری کتنے سال کی ہے؟', a: 'چار سال کی کل وقتی تعلیم، جو **آٹھ سمسٹرز** میں تقسیم ہے۔' },
        next: ['semester-cost', 'attendance', 'programs'],
        keys: ['duration', 'years', 'how long', 'semesters', 'kitne saal', 'سال', 'دورانیہ'],
    },
    ms: {
        en: {
            q: 'What do I need for MS admission?',
            a: `A 16-year computing degree with at least **60% or CGPA 2.00**, plus the **HAT-1** or NU admission test. Merit is 50% test and 50% bachelor’s record. [Eligibility](${L.eligibility})`,
        },
        roman: {
            q: 'MS admission ke liye kya chahiye?',
            a: `16 saal ki computing degree jisme kam az kam **60% ya CGPA 2.00** ho, aur **HAT-1** ya NU admission test. Merit 50% test aur 50% bachelor ke record par banta hai. [Eligibility](${L.eligibility})`,
        },
        ur: {
            q: 'ایم ایس میں داخلے کے لیے کیا درکار ہے؟',
            a: `کم از کم **60 فیصد یا 2.00 سی جی پی اے** کے ساتھ 16 سالہ کمپیوٹنگ ڈگری، اور **HAT-1** یا این یو کا داخلہ ٹیسٹ۔ میرٹ 50 فیصد ٹیسٹ اور 50 فیصد بیچلر کے ریکارڈ پر بنتا ہے۔ [اہلیت کا معیار](${L.eligibility})`,
        },
        next: ['programs', 'fees', 'scholarships'],
        keys: ['ms', 'masters', 'master', 'mphil', 'graduate', 'hat', 'gat', 'ایم ایس'],
    },
    transfer: {
        en: {
            q: 'Can I change my campus or program later?',
            a: 'A campus transfer is possible after completing **at least two semesters**, subject to conditions (transfer fee Rs 5,000). Changing your degree program needs a fresh admission on merit.',
        },
        roman: {
            q: 'Kya baad mein campus ya program change ho sakta hai?',
            a: 'Campus transfer **kam az kam do semesters** mukammal karne ke baad kuch sharait ke saath mumkin hai (transfer fee Rs 5,000). Degree program change karne ke liye merit par naya admission lena hota hai.',
        },
        ur: {
            q: 'کیا بعد میں کیمپس یا پروگرام تبدیل ہو سکتا ہے؟',
            a: 'کیمپس ٹرانسفر **کم از کم دو سمسٹر** مکمل کرنے کے بعد کچھ شرائط کے ساتھ ممکن ہے (ٹرانسفر فیس 5,000 روپے)۔ ڈگری پروگرام بدلنے کے لیے میرٹ پر نیا داخلہ لینا ہوتا ہے۔',
        },
        next: ['gpa', 'attendance', 'programs'],
        keys: ['transfer', 'change', 'migration', 'switch', 'shift', 'ٹرانسفر', 'تبدیل'],
    },

    // ── Fees & money ───────────────────────────────────────────────────────────
    fees: {
        en: {
            q: 'What is the BS fee structure?',
            a: 'Tuition is **Rs 12,000 per credit hour** (2026-27). At admission you also pay a one-time **Rs 30,000** admission fee and a refundable **Rs 20,000** security deposit, plus **Rs 2,500** per semester for the Student Activities Fund. [Fee structure](/admissions/fee-structure/)',
        },
        roman: {
            q: 'BS program ke fees structure kiya hai?',
            a: 'BS ki tuition fee **Rs 12,000 per credit hour** hai (2026-27). Admission ke waqt **Rs 30,000** admission fee (aik dafa) aur **Rs 20,000** refundable security deposit, aur har semester **Rs 2,500** Student Activities Fund. [Fee structure](/admissions/fee-structure/)',
        },
        ur: {
            q: 'بی ایس پروگرام کی فیس کا ڈھانچہ کیا ہے؟',
            a: 'بی ایس کی ٹیوشن فیس **12,000 روپے فی کریڈٹ آور** ہے (2026 تا 2027)۔ داخلے کے وقت **30,000 روپے** داخلہ فیس (ایک بار) اور **20,000 روپے** قابلِ واپسی سیکیورٹی ڈپازٹ، اور ہر سمسٹر **2,500 روپے** اسٹوڈنٹ ایکٹیویٹیز فنڈ۔ [فیس اسٹرکچر](/admissions/fee-structure/)',
        },
        next: ['semester-cost', 'installments', 'scholarships'],
        keys: ['fee', 'fees', 'tuition', 'cost', 'charges', 'price', 'kitni', 'paise', 'credit hour', 'فیس', 'ٹیوشن'],
    },
    'semester-cost': {
        en: {
            q: 'How much does one semester cost?',
            a: 'It depends on your credit hours. For example, **17 credit hours × Rs 12,000 = Rs 204,000** in tuition, plus Rs 2,500 for the Student Activities Fund.',
        },
        roman: {
            q: 'Aik semester ka kharcha kitna hai?',
            a: 'Yeh credit hours par depend karta hai. Misal ke taur par **17 credit hours × Rs 12,000 = Rs 204,000** tuition, plus Rs 2,500 Student Activities Fund.',
        },
        ur: {
            q: 'ایک سمسٹر کا خرچہ کتنا ہے؟',
            a: 'یہ کریڈٹ آورز پر منحصر ہے۔ مثال کے طور پر **17 کریڈٹ آورز × 12,000 روپے = 204,000 روپے** ٹیوشن فیس، اور ساتھ 2,500 روپے اسٹوڈنٹ ایکٹیویٹیز فنڈ۔',
        },
        next: ['installments', 'scholarships', 'refund'],
        keys: ['semester fee', 'per semester', 'one semester', 'total fee', 'how much', 'kharcha', 'خرچہ', 'سمسٹر'],
    },
    installments: {
        en: {
            q: 'Can I pay the fee in installments?',
            a: 'No. Tuition is paid **in full before each semester**; the university doesn’t offer installment plans. Students who need help can apply for scholarships or interest-free loans.',
        },
        roman: {
            q: 'Kya fee qiston mein jama ho sakti hai?',
            a: 'Nahi. Tuition fee **har semester se pehle poori** jama karni hoti hai; university installments ki sahulat nahi deti. Madad ke liye scholarships ya interest-free loans ke liye apply kar sakte hain.',
        },
        ur: {
            q: 'کیا فیس قسطوں میں جمع ہو سکتی ہے؟',
            a: 'نہیں۔ ٹیوشن فیس **ہر سمسٹر سے پہلے پوری** جمع کرنی ہوتی ہے؛ یونیورسٹی اقساط کی سہولت نہیں دیتی۔ مدد کے لیے اسکالرشپ یا بلا سود قرض کے لیے درخواست دی جا سکتی ہے۔',
        },
        next: ['scholarships', 'loan', 'refund'],
        keys: ['installment', 'installments', 'qist', 'qiston', 'monthly', 'pay later', 'قسط', 'قسطوں', 'اقساط'],
    },
    refund: {
        en: {
            q: 'What is the fee refund policy?',
            a: 'The admission fee is non-refundable; the security deposit is returned when you finish. Tuition: **100%** back within 10 days of classes starting, 80% by day 15, 60% by day 20, 50% by day 30, nothing after.',
        },
        roman: {
            q: 'Fee refund ki policy kya hai?',
            a: 'Admission fee wapas nahi hoti; security deposit degree mukammal hone par wapas milta hai. Tuition: classes shuru hone ke 10 din tak **100%**, 15 din tak 80%, 20 din tak 60%, 30 din tak 50%, uske baad kuch nahi.',
        },
        ur: {
            q: 'فیس واپسی کی پالیسی کیا ہے؟',
            a: 'داخلہ فیس واپس نہیں ہوتی؛ سیکیورٹی ڈپازٹ تعلیم مکمل ہونے پر واپس ملتا ہے۔ ٹیوشن فیس: کلاسز شروع ہونے کے 10 دن تک **100 فیصد**، 15 دن تک 80 فیصد، 20 دن تک 60 فیصد، 30 دن تک 50 فیصد، اس کے بعد کچھ نہیں۔',
        },
        next: ['installments', 'transfer', 'fees'],
        keys: ['refund', 'return', 'wapas', 'withdraw', 'cancel', 'واپسی', 'ریفنڈ'],
    },
    scholarships: {
        en: {
            q: 'Are scholarships available?',
            a: `Yes. **Merit scholarships** (full tuition) go to the top three of each board and of each campus’s NU merit list, kept with a semester GPA of 3.0+. There are also interest-free study loans and external ones like PEEF and the PM’s ICT scholarship. [Scholarships](${L.scholarship})`,
        },
        roman: {
            q: 'Kya scholarships available hain?',
            a: `Ji haan. **Merit scholarships** (poori tuition) har board aur har campus ki NU merit list ke top teen students ko milti hain, aur semester GPA 3.0+ rakhne par jaari rehti hain. Iske ilawa interest-free study loans aur PEEF aur PM ICT jaisi bairooni scholarships bhi hain. [Scholarships](${L.scholarship})`,
        },
        ur: {
            q: 'کیا اسکالرشپس دستیاب ہیں؟',
            a: `جی ہاں۔ **میرٹ اسکالرشپ** (پوری ٹیوشن فیس) ہر بورڈ اور ہر کیمپس کی این یو میرٹ لسٹ کے پہلے تین طلباء کو ملتی ہے، اور سمسٹر جی پی اے 3.0 یا زیادہ رکھنے پر جاری رہتی ہے۔ اس کے علاوہ بلا سود تعلیمی قرض اور PEEF اور وزیراعظم ICT جیسی بیرونی اسکالرشپس بھی ہیں۔ [اسکالرشپس](${L.scholarship})`,
        },
        next: ['loan', 'installments', 'gpa'],
        keys: ['scholarship', 'scholarships', 'financial aid', 'aid', 'free', 'peef', 'merit scholarship', 'وظیفہ', 'اسکالرشپ', 'اسکالرشپس'],
    },
    loan: {
        en: {
            q: 'How do I get financial help?',
            a: 'FAST offers **interest-free study loans** for bright students who can’t afford the fee, and Ihsan Trust offers Qarz-e-Hasna. New students pay the first semester in full; aid is decided on need and academic performance.',
        },
        roman: {
            q: 'Financial madad kaise milegi?',
            a: 'FAST un hoshiyar students ko **interest-free study loans** deti hai jo fee afford nahi kar sakte, aur Ihsan Trust Qarz-e-Hasna deta hai. Naye students pehla semester poora pay karte hain; madad zaroorat aur academic performance par di jati hai.',
        },
        ur: {
            q: 'مالی مدد کیسے مل سکتی ہے؟',
            a: 'فاسٹ ان ذہین طلباء کو **بلا سود تعلیمی قرض** دیتی ہے جو فیس ادا نہیں کر سکتے، اور احسان ٹرسٹ قرضِ حسنہ دیتا ہے۔ نئے طلباء پہلے سمسٹر کی پوری فیس ادا کرتے ہیں؛ مدد ضرورت اور تعلیمی کارکردگی کی بنیاد پر دی جاتی ہے۔',
        },
        next: ['scholarships', 'installments', 'contact'],
        keys: ['loan', 'qarz', 'need based', 'need-based', 'financial', 'madad', 'afford', 'poor', 'قرض', 'مالی', 'مدد'],
    },

    // ── Hostel & campus life ──────────────────────────────────────────────────
    hostel: {
        en: {
            q: 'Is there a hostel on campus?',
            a: 'Yes, but on-campus hostels are for **male students only**. Seats are first-come, first-served, with priority for students who chose Peshawar as their first campus. [Hostel details](/student/hostel/)',
        },
        roman: {
            q: 'Kya FAST University mein on-campus hostel facility maujood hai?',
            a: 'Ji haan. Peshawar campus mein on-campus hostel hai, lekin **sirf male students** ke liye. Seats first-come, first-served milti hain aur un students ko tarjeeh di jati hai jinhon ne Peshawar ko pehli preference rakha. Girls ke liye qareeb private hostels ki list maujood hai. [Hostel details](/student/hostel/)',
        },
        ur: {
            q: 'کیا فاسٹ یونیورسٹی میں کیمپس کے اندر ہاسٹل کی سہولت موجود ہے؟',
            a: 'جی ہاں۔ پشاور کیمپس میں ہاسٹل موجود ہے، لیکن **صرف طلباء (لڑکوں)** کے لیے۔ سیٹیں پہلے آئیے پہلے پائیے کی بنیاد پر ملتی ہیں اور ان طلباء کو ترجیح دی جاتی ہے جنہوں نے پشاور کو پہلی ترجیح رکھا۔ طالبات کے لیے قریبی پرائیویٹ ہاسٹلز کی فہرست موجود ہے۔ [ہاسٹل کی تفصیل](/student/hostel/)',
        },
        next: ['hostel-apply', 'hostel-girls', 'transport'],
        keys: ['hostel', 'hostal', 'rihaish', 'accommodation', 'room', 'dorm', 'boarding', 'ہاسٹل', 'رہائش'],
    },
    'hostel-apply': {
        en: {
            q: 'How do I apply for the hostel?',
            a: 'Submit the Hostel Allocation Request on the [hostel page](/student/hostel/). Once your status shows **Room Allocated**, email the signed form, CNIC/B-Form, bank draft and a photo to **hostel@pwr.nu.edu.pk** and courier the originals to campus.',
        },
        roman: {
            q: 'Hostel ke liye apply kaise karein?',
            a: '[Hostel page](/student/hostel/) par Hostel Allocation Request submit karein. Jab status **Room Allocated** ho jaye, to signed form, CNIC/B-Form, bank draft aur photo **hostel@pwr.nu.edu.pk** par email karein aur originals courier kar dein.',
        },
        ur: {
            q: 'ہاسٹل کے لیے درخواست کیسے دیں؟',
            a: '[ہاسٹل کے صفحے](/student/hostel/) پر ہاسٹل الاٹمنٹ کی درخواست جمع کروائیں۔ جب اسٹیٹس **Room Allocated** ہو جائے تو دستخط شدہ فارم، شناختی کارڈ/ب فارم، بینک ڈرافٹ اور تصویر **hostel@pwr.nu.edu.pk** پر ای میل کریں اور اصل کاغذات کوریئر کر دیں۔',
        },
        next: ['hostel-girls', 'transport', 'documents'],
        keys: ['hostel apply', 'hostel form', 'allocation', 'room allocated', 'hostel challan', 'ہاسٹل درخواست'],
    },
    'hostel-girls': {
        en: {
            q: 'Is there a hostel for female students?',
            a: 'Not on campus. Female students can choose from the **private hostels** near campus listed on the [hostel page](/student/hostel/), with contacts and rates.',
        },
        roman: {
            q: 'Kya girls ke liye hostel hai?',
            a: 'Campus par nahi. Female students campus ke qareeb **private hostels** mein reh sakti hain, jinki list contacts aur rates ke saath [hostel page](/student/hostel/) par hai.',
        },
        ur: {
            q: 'کیا طالبات کے لیے ہاسٹل موجود ہے؟',
            a: 'کیمپس میں نہیں۔ طالبات کیمپس کے قریب **پرائیویٹ ہاسٹلز** میں رہ سکتی ہیں، جن کی فہرست رابطہ نمبرز اور کرایوں کے ساتھ [ہاسٹل کے صفحے](/student/hostel/) پر موجود ہے۔',
        },
        next: ['transport', 'location', 'hostel-apply'],
        keys: ['girls', 'girl', 'female', 'women', 'ladies', 'larkiyon', 'girls hostel', 'طالبات', 'لڑکیوں', 'خواتین'],
    },
    transport: {
        en: {
            q: 'Does the campus provide transport?',
            a: 'Yes. University buses pick up and drop students from selected points across **Peshawar city**, on a self-finance basis. They don’t cover areas outside the city.',
        },
        roman: {
            q: 'Kya campus transport deta hai?',
            a: 'Ji haan. University buses **Peshawar shehar** ke mukhtalif points se students ko pick aur drop karti hain, self-finance basis par. Shehar se bahar ke ilaqe cover nahi hote.',
        },
        ur: {
            q: 'کیا کیمپس ٹرانسپورٹ کی سہولت دیتا ہے؟',
            a: 'جی ہاں۔ یونیورسٹی کی بسیں **پشاور شہر** کے مختلف مقامات سے طلباء کو لاتی اور لے جاتی ہیں، اپنے خرچ کی بنیاد پر۔ شہر سے باہر کے علاقے شامل نہیں۔',
        },
        next: ['location', 'facilities', 'hostel'],
        keys: ['transport', 'bus', 'buses', 'pick', 'drop', 'van', 'point', 'ٹرانسپورٹ', 'بس', 'بسیں'],
    },
    facilities: {
        en: {
            q: 'What facilities does the campus have?',
            a: 'Air-conditioned cafeteria, campus-wide Wi-Fi, computer labs, an e-library, projector-equipped classrooms, and a sports area with basketball, volleyball, badminton, table tennis and futsal. [Campus facilities](/campus-facilities/)',
        },
        roman: {
            q: 'Campus mein kaun si facilities hain?',
            a: 'AC cafeteria, poore campus mein Wi-Fi, computer labs, e-library, projector wale classrooms, aur basketball, volleyball, badminton, table tennis aur futsal ke liye sports area. [Campus facilities](/campus-facilities/)',
        },
        ur: {
            q: 'کیمپس میں کون سی سہولیات موجود ہیں؟',
            a: 'ایئر کنڈیشنڈ کیفے ٹیریا، پورے کیمپس میں وائی فائی، کمپیوٹر لیبز، ای لائبریری، پروجیکٹر والے کلاس رومز، اور باسکٹ بال، والی بال، بیڈمنٹن، ٹیبل ٹینس اور فٹسال کے لیے کھیلوں کی جگہ۔ [کیمپس کی سہولیات](/campus-facilities/)',
        },
        next: ['library', 'societies', 'transport'],
        keys: ['facilities', 'facility', 'cafeteria', 'wifi', 'labs', 'sports', 'gym', 'سہولیات', 'کیفے ٹیریا', 'کھیل'],
    },
    library: {
        en: {
            q: 'What does the library offer?',
            a: 'Course and reference books, an online catalogue with inter-campus book loans, the **HEC Digital Library** of journals and e-books, and a network server with course slides and past FYPs. [Library](/library/)',
        },
        roman: {
            q: 'Library mein kya kya hai?',
            a: 'Course aur reference books, online catalogue jisse doosre campus se bhi kitab mangwa sakte hain, journals aur e-books ke liye **HEC Digital Library**, aur course slides aur purane FYPs wala network server. [Library](/library/)',
        },
        ur: {
            q: 'لائبریری میں کیا کچھ موجود ہے؟',
            a: 'نصابی اور حوالہ جاتی کتب، آن لائن کیٹلاگ جس سے دوسرے کیمپس سے بھی کتاب منگوائی جا سکتی ہے، جرائد اور ای بکس کے لیے **ایچ ای سی ڈیجیٹل لائبریری**، اور کورس سلائیڈز اور پرانے ایف وائی پیز والا نیٹ ورک سرور۔ [لائبریری](/library/)',
        },
        next: ['facilities', 'societies', 'programs'],
        keys: ['library', 'books', 'kitab', 'journals', 'digital library', 'لائبریری', 'کتب', 'کتاب'],
    },
    societies: {
        en: {
            q: 'Which student societies are there?',
            a: 'ACM Student Chapter, IEEE NUCES Peshawar, Microsoft Student Partners, FAST Entrepreneurship Society, FAST Hope Society, FAST Quran Society and FAST Wake Up Society.',
        },
        roman: {
            q: 'Kaun si student societies hain?',
            a: 'ACM Student Chapter, IEEE NUCES Peshawar, Microsoft Student Partners, FAST Entrepreneurship Society, FAST Hope Society, FAST Quran Society aur FAST Wake Up Society.',
        },
        ur: {
            q: 'کون سی طلباء سوسائٹیز موجود ہیں؟',
            a: 'اے سی ایم اسٹوڈنٹ چیپٹر، آئی ای ای ای نیوسیس پشاور، مائیکروسافٹ اسٹوڈنٹ پارٹنرز، فاسٹ انٹرپرینیورشپ سوسائٹی، فاسٹ ہوپ سوسائٹی، فاسٹ قرآن سوسائٹی اور فاسٹ ویک اپ سوسائٹی۔',
        },
        next: ['facilities', 'orientation', 'about-mahir'],
        keys: ['society', 'societies', 'club', 'clubs', 'acm', 'ieee', 'extracurricular', 'سوسائٹی', 'سوسائٹیز', 'کلب'],
    },
    orientation: {
        en: {
            q: 'When do classes start for new students?',
            a: 'For Spring 2027, classes start on **Jan 18**, after admission formalities on Jan 13–15. Watch your admission portal and email for orientation details.',
        },
        roman: {
            q: 'Naye students ki classes kab shuru hoti hain?',
            a: 'Spring 2027 ke liye classes **18 Jan** se shuru hongi, 13–15 Jan ki admission formalities ke baad. Orientation ki tafseel ke liye apna admission portal aur email check karte rahein.',
        },
        ur: {
            q: 'نئے طلباء کی کلاسز کب شروع ہوتی ہیں؟',
            a: 'اسپرنگ 2027 کی کلاسز **18 جنوری** سے شروع ہوں گی، 13 تا 15 جنوری کی داخلہ کارروائی کے بعد۔ اورینٹیشن کی تفصیل کے لیے اپنا ایڈمیشن پورٹل اور ای میل دیکھتے رہیں۔',
        },
        next: ['documents', 'hostel', 'attendance'],
        keys: ['orientation', 'classes start', 'first day', 'commencement', 'shuru', 'اورینٹیشن', 'کلاسز'],
    },

    // ── Academic rules ────────────────────────────────────────────────────────
    attendance: {
        en: {
            q: 'What is the attendance requirement?',
            a: 'At least **80%** in undergraduate courses (75% for graduate). Below that you can’t sit the final exam and get an **FA** grade.',
        },
        roman: {
            q: 'Attendance kitni zaroori hai?',
            a: 'Undergraduate courses mein kam az kam **80%** (graduate mein 75%). Isse kam hone par final exam nahi de sakte aur **FA** grade milta hai.',
        },
        ur: {
            q: 'حاضری کتنی ضروری ہے؟',
            a: 'انڈرگریجویٹ کورسز میں کم از کم **80 فیصد** (گریجویٹ میں 75 فیصد)۔ اس سے کم ہونے پر فائنل امتحان میں نہیں بیٹھ سکتے اور **FA** گریڈ ملتا ہے۔',
        },
        next: ['gpa', 'transfer', 'duration'],
        keys: ['attendance', 'absent', 'absence', 'short attendance', 'haziri', 'حاضری', 'غیر حاضری'],
    },
    gpa: {
        en: {
            q: 'What CGPA do I need to stay in good standing?',
            a: 'BS students need a CGPA of at least **2.00** (MS 2.50, PhD 3.00). Falling below gives an academic warning, and repeated warnings can lead to dismissal.',
        },
        roman: {
            q: 'Good standing ke liye kitna CGPA chahiye?',
            a: 'BS students ka CGPA kam az kam **2.00** hona chahiye (MS 2.50, PhD 3.00). Isse kam hone par academic warning milti hai, aur bar bar warning milne par dismissal ho sakta hai.',
        },
        ur: {
            q: 'تعلیمی حیثیت برقرار رکھنے کے لیے کتنا سی جی پی اے چاہیے؟',
            a: 'بی ایس طلباء کا سی جی پی اے کم از کم **2.00** ہونا چاہیے (ایم ایس 2.50، پی ایچ ڈی 3.00)۔ اس سے کم ہونے پر تعلیمی وارننگ ملتی ہے، اور بار بار وارننگ پر اخراج ہو سکتا ہے۔',
        },
        next: ['attendance', 'scholarships', 'transfer'],
        keys: ['cgpa', 'gpa', 'warning', 'probation', 'grades', 'grading', 'dismiss', 'سی جی پی اے', 'جی پی اے', 'وارننگ'],
    },

    // ── Contact & about ───────────────────────────────────────────────────────
    location: {
        en: {
            q: 'Where is the campus?',
            a: `**160 Industrial Estate, Hayatabad, Peshawar.** [Open in Google Maps](${L.maps})`,
        },
        roman: {
            q: 'Campus kahan hai?',
            a: `**160 Industrial Estate, Hayatabad, Peshawar.** [Google Maps par dekhein](${L.maps})`,
        },
        ur: {
            q: 'کیمپس کہاں واقع ہے؟',
            a: `**160 انڈسٹریل اسٹیٹ، حیات آباد، پشاور۔** [گوگل میپس پر دیکھیں](${L.maps})`,
        },
        next: ['transport', 'contact', 'facilities'],
        keys: ['where', 'location', 'address', 'map', 'kahan', 'hayatabad', 'directions', 'کہاں', 'پتہ', 'حیات آباد'],
    },
    contact: {
        en: {
            q: 'How can I contact the admissions office?',
            a: 'Call **+92 (0)91 111 128 128** (Mon–Fri, 8:00–17:00) or email **admissions.pwr@nu.edu.pk**. [Contact page](/contact/)',
        },
        roman: {
            q: 'Admissions office se rabta kaise karein?',
            a: '**+92 (0)91 111 128 128** par call karein (Monday–Friday, 8:00–17:00) ya **admissions.pwr@nu.edu.pk** par email karein. [Contact page](/contact/)',
        },
        ur: {
            q: 'ایڈمیشن آفس سے رابطہ کیسے کریں؟',
            a: '**+92 (0)91 111 128 128** پر کال کریں (پیر تا جمعہ، صبح 8 سے شام 5 بجے) یا **admissions.pwr@nu.edu.pk** پر ای میل کریں۔ [رابطے کا صفحہ](/contact/)',
        },
        next: ['location', 'apply', 'about-mahir'],
        keys: ['contact', 'phone', 'call', 'email', 'number', 'office', 'helpline', 'rabta', 'رابطہ', 'فون'],
    },
    'about-mahir': {
        en: {
            q: 'Who built Mahir?',
            a: `Mahir on Call is a Final Year Project by [Uzair Ahmad](${L.uzair}) (Project Lead), [Arsalan Mateen](${L.arsalan}) and [Muhammad Sohaib](${L.sohaib}). It isn’t an official FAST-NUCES service. [About the project](/about/)`,
        },
        roman: {
            q: 'Mahir kis ne banaya?',
            a: `Mahir on Call aik Final Year Project hai jo [Uzair Ahmad](${L.uzair}) (Project Lead), [Arsalan Mateen](${L.arsalan}) aur [Muhammad Sohaib](${L.sohaib}) ne banaya. Yeh FAST-NUCES ki official service nahi hai. [Project ke baare mein](/about/)`,
        },
        ur: {
            q: 'ماہر کس نے بنایا؟',
            a: `ماہر آن کال ایک فائنل ایئر پراجیکٹ ہے جسے [عزیر احمد](${L.uzair}) (پراجیکٹ لیڈ)، [ارسلان متین](${L.arsalan}) اور [محمد صہیب](${L.sohaib}) نے بنایا۔ یہ فاسٹ نیوسیس کی سرکاری سروس نہیں ہے۔ [پراجیکٹ کے بارے میں](/about/)`,
        },
        next: ['programs', 'fees', 'eligibility'],
        keys: ['mahir', 'who made', 'who built', 'built you', 'made you', 'who are you', 'developer', 'kis ne banaya', 'ماہر', 'بنایا'],
    },
}

export const STARTERS = ['eligibility', 'hostel', 'fees']

// Text for the chat panel itself, per language.
export const UI = {
    en: {
        status: 'Urdu & English voice assistant',
        offline: 'Offline',
        welcomeTitle: "Hi, I'm Mahir",
        welcomeBody: 'Ask about admissions, fees or programs. Type, or tap the mic and speak in Urdu or English.',
        placeholder: 'Type your question',
        followUps: 'You might also ask',
        offlineBanner: "Mahir's live server is offline, so answers come from a built-in list of common questions.",
        noServer: "I can't reach my server right now, so I can only answer common questions. Try one of these:",
        listening: "Listening… tap stop when you're done",
        language: 'Chat language',
        clearTitle: 'Delete this chat?',
        clearBody: "All messages in this conversation will be removed. This can't be undone.",
        clearYes: 'Delete chat',
        clearNo: 'Continue chatting',
    },
    roman: {
        status: 'Urdu & English voice assistant',
        offline: 'Offline',
        welcomeTitle: 'Assalam o Alaikum, main Mahir hoon',
        welcomeBody: 'Admissions, fees ya programs ke baare mein poochein. Type karein, ya mic dabayein aur Urdu ya English mein bolein.',
        placeholder: 'Apna sawal likhein',
        followUps: 'Yeh bhi pooch sakte hain',
        offlineBanner: 'Mahir ka live server abhi offline hai, is liye jawab aam sawalon ki built-in list se aa rahe hain.',
        noServer: 'Abhi mera server dastiyab nahi, is liye main sirf aam sawalon ke jawab de sakta hoon. Inme se koi try karein:',
        listening: 'Sun raha hoon… khatam hone par stop dabayein',
        language: 'Chat ki zubaan',
        clearTitle: 'Kya yeh chat delete karni hai?',
        clearBody: 'Is guftagu ke tamam messages hata diye jayenge. Yeh wapas nahi aa sakenge.',
        clearYes: 'Chat delete karein',
        clearNo: 'Chat jaari rakhein',
    },
    ur: {
        status: 'اردو اور انگریزی وائس اسسٹنٹ',
        offline: 'آف لائن',
        welcomeTitle: 'السلام علیکم، میں ماہر ہوں',
        welcomeBody: 'داخلے، فیس یا پروگرامز کے بارے میں پوچھیں۔ لکھیں، یا مائیک دبائیں اور اردو یا انگریزی میں بولیں۔',
        placeholder: 'اپنا سوال لکھیں',
        followUps: 'یہ بھی پوچھ سکتے ہیں',
        offlineBanner: 'ماہر کا لائیو سرور ابھی آف لائن ہے، اس لیے جوابات عام سوالات کی پہلے سے تیار فہرست سے دیے جا رہے ہیں۔',
        noServer: 'ابھی میرا سرور دستیاب نہیں، اس لیے میں صرف عام سوالات کے جواب دے سکتا ہوں۔ ان میں سے کوئی آزمائیں:',
        listening: 'سن رہا ہوں… مکمل ہونے پر اسٹاپ دبائیں',
        language: 'چیٹ کی زبان',
        clearTitle: 'کیا یہ چیٹ حذف کرنی ہے؟',
        clearBody: 'اس گفتگو کے تمام پیغامات ہٹا دیے جائیں گے۔ یہ واپس نہیں آ سکیں گے۔',
        clearYes: 'چیٹ حذف کریں',
        clearNo: 'چیٹ جاری رکھیں',
    },
}

/** True when text is written in Urdu (Arabic) script. */
export const isUrduScript = (text) => /[\u0600-\u06FF]/.test(text || '')

/** The question and answer of an entry in a language, falling back to English. */
export function faqText(id, lang) {
    const item = FAQ[id]
    return item ? item[lang] || item.en : null
}

const normalize = (text) => (text || '').trim().toLowerCase().replace(/[؟?!.،,\s]+$/u, '')

const QUESTION_TO_ID = new Map()
for (const [id, item] of Object.entries(FAQ)) {
    for (const { id: lang } of LANGUAGES) QUESTION_TO_ID.set(normalize(item[lang].q), id)
}

/** The FAQ id for a question typed exactly as one of ours (in any language), if any. */
export function exactFaq(text) {
    return QUESTION_TO_ID.get(normalize(text)) || null
}

/** Best keyword match for free text (English, Roman Urdu or Urdu), or null. */
export function matchFaq(text) {
    const t = ` ${(text || '').toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, ' ').replace(/\s+/g, ' ')} `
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
    const rest = Object.keys(FAQ)
    // Rotate through the remaining topics in a stable but varied order.
    const offset = (asked.size * 7) % rest.length
    rest.slice(offset).concat(rest.slice(0, offset)).forEach(add)
    if (pool.length < count) {
        // Everything has been asked: start the loop again with this answer's suggestions.
        ;(FAQ[fromId]?.next || []).forEach((id) => FAQ[id] && !pool.includes(id) && pool.push(id))
    }
    return pool.slice(0, count)
}
