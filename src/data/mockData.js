// eKlick Student Information Operating System Dataset
// 100% Focused on Official Kerala Educational Data & Verified Sources

export const INSTITUTIONS = [
  {
    id: 'ktu',
    name: 'APJ Abdul Kalam Technological University',
    shortName: 'KTU',
    location: 'Thiruvananthapuram, Kerala',
    category: 'State Engineering University',
    established: 2014,
    studentsCount: '150,000+',
    officialWebsite: 'https://ktu.edu.in',
    syllabusScheme: '2024 Scheme (FYUGP & B.Tech)',
    verifiedSource: 'KTU Official Portal',
    sectionsCount: { syllabus: 48, questionPapers: 320, notifications: 14 }
  },
  {
    id: 'calicut',
    name: 'University of Calicut',
    shortName: 'Calicut University',
    location: 'Thenhipalam, Malappuram',
    category: 'State Affiliating University',
    established: 1968,
    studentsCount: '300,000+',
    officialWebsite: 'https://uoc.ac.in',
    syllabusScheme: 'Four Year UG Programme (FYUGP 2024)',
    verifiedSource: 'Pareeksha Bhavan UOC',
    sectionsCount: { syllabus: 120, questionPapers: 650, notifications: 28 }
  },
  {
    id: 'ignou',
    name: 'Indira Gandhi National Open University',
    shortName: 'IGNOU Kerala',
    location: 'Trivandrum & Cochin Regional Centres',
    category: 'Central Open University',
    established: 1985,
    studentsCount: '85,000+ (Kerala)',
    officialWebsite: 'https://ignou.ac.in',
    syllabusScheme: 'CBCS Pattern 2025/2026',
    verifiedSource: 'IGNOU Student Evaluation Division',
    sectionsCount: { syllabus: 90, questionPapers: 420, notifications: 19 }
  },
  {
    id: 'kerala-uni',
    name: 'University of Kerala',
    shortName: 'Kerala University',
    location: 'Thiruvananthapuram',
    category: 'State University',
    established: 1937,
    studentsCount: '250,000+',
    officialWebsite: 'https://keralauniversity.ac.in',
    syllabusScheme: 'FYUGP 2024 Regulations',
    verifiedSource: 'Kerala University Examination Portal',
    sectionsCount: { syllabus: 110, questionPapers: 580, notifications: 22 }
  },
  {
    id: 'mgu',
    name: 'Mahatma Gandhi University',
    shortName: 'MG University',
    location: 'Kottayam, Kerala',
    category: 'State University',
    established: 1983,
    studentsCount: '200,000+',
    officialWebsite: 'https://mgu.ac.in',
    syllabusScheme: 'FYUGP 2024 Scheme',
    verifiedSource: 'MGU Press Release & Portal',
    sectionsCount: { syllabus: 95, questionPapers: 490, notifications: 18 }
  },
  {
    id: 'kannur',
    name: 'Kannur University',
    shortName: 'Kannur University',
    location: 'Kannur, Kerala',
    category: 'State University',
    established: 1996,
    studentsCount: '90,000+',
    officialWebsite: 'https://kannuruniversity.ac.in',
    syllabusScheme: 'CBCSS & FYUGP 2024',
    verifiedSource: 'Kannur Exam Desk',
    sectionsCount: { syllabus: 65, questionPapers: 280, notifications: 11 }
  },
  {
    id: 'cusat',
    name: 'Cochin University of Science & Technology',
    shortName: 'CUSAT',
    category: 'Autonomous State Tech University',
    location: 'Kochi, Kerala',
    established: 1971,
    studentsCount: '16,000+',
    officialWebsite: 'https://cusat.ac.in',
    syllabusScheme: 'CUSAT Academic Regulations 2025',
    verifiedSource: 'CUSAT Directorate of Admissions',
    sectionsCount: { syllabus: 42, questionPapers: 210, notifications: 8 }
  }
];

export const LATEST_OFFICIAL_UPDATES = [
  {
    id: 'up-1',
    institution: 'KTU',
    examName: 'KTU B.Tech S4',
    title: 'B.Tech S4 & S6 Regular & Supplementary Exam Timetable July/August 2026',
    date: '25 July 2026',
    category: 'Exam Timetable',
    officialLink: 'https://ktu.edu.in/eu/att/attachments.htm',
    verified: true,
    summary: 'Examinations commence on August 4, 2026. Hall tickets available for download via student e-gov portal starting July 29.'
  },
  {
    id: 'up-2',
    institution: 'CEE Kerala',
    examName: 'KEAM 2026',
    title: 'KEAM 2026 Trial Seat Allotment Results Published Online',
    date: '25 July 2026',
    category: 'Counselling Schedule',
    officialLink: 'https://cee.kerala.gov.in',
    verified: true,
    summary: 'Trial seat allotment results available for B.Tech merit seats. Option rearrangement active for 48 hours.'
  },
  {
    id: 'up-3',
    institution: 'NTA & CEE Kerala',
    examName: 'NEET UG 2026',
    title: 'Kerala Medical Admission 85% State Quota Category List Released',
    date: '24 July 2026',
    category: 'Counselling Schedule',
    officialLink: 'https://cee.kerala.gov.in',
    verified: true,
    summary: 'CEE Kerala has published the category-wise merit list for MBBS/BDS admissions across Kerala Govt & Private Medical Colleges.'
  },
  {
    id: 'up-4',
    institution: 'Kerala PSC',
    examName: 'Kerala PSC LDC 2026',
    title: 'LDC 2026 Prelims Admission Tickets Released on One Time Registration Portal',
    date: '24 July 2026',
    category: 'Hall Ticket Notice',
    officialLink: 'https://thulasi.psc.kerala.gov.in',
    verified: true,
    summary: 'Examination scheduled for August 16, 2026 across 14 districts. Candidates must bring printed admission ticket and photo ID.'
  },
  {
    id: 'up-5',
    institution: 'NTA',
    examName: 'JEE Main 2026',
    title: 'JEE Main Session 2 Cutoff Ranks & JoSAA Counselling Round 1 Allotment',
    date: '22 July 2026',
    category: 'Counselling Schedule',
    officialLink: 'https://jeemain.nta.nic.in',
    verified: true,
    summary: 'JoSAA seat allocation results declared for NIT Calicut, IIT Palakkad, and top central institutes.'
  }
];

export const EXAM_CATEGORIES = [
  {
    id: 'Medical',
    title: 'Medical',
    iconName: 'Stethoscope',
    count: 3,
    description: 'National and state entrance exams for MBBS, BDS, BAMS, BHMS, BSMS, and Allied Health Sciences.',
    featuredExams: ['NEET UG', 'AIIMS Nursing', 'JIPMER MBBS (via NEET)']
  },
  {
    id: 'Engineering',
    title: 'Engineering',
    iconName: 'Cpu',
    count: 4,
    description: 'Premier national and state engineering tests for B.Tech, M.Tech, and Architecture seats.',
    featuredExams: ['JEE Main', 'JEE Advanced', 'KEAM', 'GATE']
  },
  {
    id: 'Government Jobs',
    title: 'Government Jobs',
    iconName: 'Building2',
    count: 4,
    description: 'Constitutional state & central recruitment exams for administration, police, railways, and civil services.',
    featuredExams: ['Kerala PSC', 'SSC CGL', 'UPSC CSE', 'RRB NTPC']
  },
  {
    id: 'Higher Education',
    title: 'Higher Education',
    iconName: 'GraduationCap',
    count: 4,
    description: 'Central university admissions, management, law, research fellowships, and postgraduate degree entrance tests.',
    featuredExams: ['CUET UG', 'UGC NET', 'CAT', 'CLAT']
  }
];

export const EXAMS_HUB_SIDEBAR_DATA = {
  upcomingDeadlines: [
    { title: 'KEAM Option Registration Close', exam: 'KEAM 2026', date: '28 July 2026', daysLeft: '2 Days', tag: 'Counselling' },
    { title: 'Kerala PSC LDC Hall Ticket Link', exam: 'Kerala PSC', date: '30 July 2026', daysLeft: '4 Days', tag: 'Admit Card' },
    { title: 'NEET 85% State Quota Rank List', exam: 'NEET UG', date: '02 August 2026', daysLeft: '7 Days', tag: 'Rank List' },
    { title: 'CUET UG Phase 2 Spot Admission', exam: 'CUET UG', date: '05 August 2026', daysLeft: '10 Days', tag: 'Admission' },
    { title: 'CAT 2026 Registration Opens', exam: 'CAT', date: '10 August 2026', daysLeft: '15 Days', tag: 'Registration' }
  ],
  latestNotifications: [
    { id: 'n1', title: 'CEE Kerala KEAM 2026 Trial Seat Allotment Result Published', exam: 'KEAM 2026', date: '25 July 2026', link: 'https://cee.kerala.gov.in', official: true },
    { id: 'n2', title: 'NTA NEET UG 2026 Category-wise Cutoff Scorecard Verified', exam: 'NEET UG', date: '24 July 2026', link: 'https://neet.nta.nic.in', official: true },
    { id: 'n3', title: 'Kerala PSC LDC 2026 Prelims Hall Ticket Download Active on Thulasi', exam: 'Kerala PSC', date: '24 July 2026', link: 'https://thulasi.psc.kerala.gov.in', official: true },
    { id: 'n4', title: 'JoSAA Round 1 Seat Allocation Summary for NIT Calicut Released', exam: 'JEE Main', date: '22 July 2026', link: 'https://josaa.nic.in', official: true },
    { id: 'n5', title: 'UPSC CSE Mains 2026 Detailed Application Form (DAF-I) Released', exam: 'UPSC', date: '20 July 2026', link: 'https://upsc.gov.in', official: true }
  ],
  trendingSearches: [
    'KEAM 2026 Trial Allotment',
    'NEET Rank List Kerala',
    'Kerala PSC LDC Hall Ticket',
    'JEE Main JoSAA Cutoff',
    'CUET UG Syllabus PDF',
    'UPSC CSE Prelims Date',
    'SSC CGL Tier 1 Key',
    'CAT 2026 Eligibility'
  ],
  recentlyUpdatedExams: [
    { name: 'KEAM Engineering 2026', shortCode: 'KEAM', lastUpdated: '10 mins ago', status: 'Trial Allotment Active' },
    { name: 'NEET UG Medical 2026', shortCode: 'NEET', lastUpdated: '2 hours ago', status: 'State Quota Merit List' },
    { name: 'Kerala PSC LDC Clerical', shortCode: 'PSC', lastUpdated: '4 hours ago', status: 'Hall Ticket Download' },
    { name: 'JEE Main Engineering 2026', shortCode: 'JEE', lastUpdated: '1 day ago', status: 'JoSAA Round 1 Allotment' }
  ],
  quickDownloads: [
    { title: 'KEAM 2025 Solved CBT Question Paper with Answer Key', exam: 'KEAM', format: 'PDF', size: '2.6 MB', link: 'https://cee.kerala.gov.in' },
    { title: 'NEET UG 2025 Physics, Chemistry, Biology Solved Booklet', exam: 'NEET', format: 'PDF', size: '3.4 MB', link: 'https://neet.nta.nic.in' },
    { title: 'Kerala PSC LDC Previous 5 Year Solved OMR Question Papers', exam: 'PSC', format: 'PDF', size: '4.8 MB', link: 'https://keralapsc.gov.in' },
    { title: 'JEE Main 2025 All Shifts Solved Papers & Solutions', exam: 'JEE', format: 'PDF', size: '5.2 MB', link: 'https://jeemain.nta.nic.in' }
  ]
};

export const EXAMS_HUB_DATA = [
  {
    id: 'neet-ug',
    shortCode: 'NEET',
    name: 'NEET UG (National Eligibility cum Entrance Test)',
    category: 'Medical',
    shortSummary: 'Single national-level entrance exam for admission to MBBS, BDS, BAMS, BHMS, BSMS, and B.Sc Nursing courses across India and Kerala.',
    conductingBody: 'National Testing Agency (NTA) / CEE Kerala (State Allotment)',
    officialWebsite: 'https://neet.nta.nic.in',
    latestStatusBadge: 'CEE Kerala Medical Allotment Active',
    examFrequency: 'Annual (May)',
    examLevel: 'National & State Counselling',
    examMode: 'Pen & Paper (OMR Sheet)',
    duration: '3 Hours 20 Minutes (200 Minutes)',
    language: '13 Languages including English, Malayalam, Hindi',
    
    overview: {
      whatIsIt: 'NEET UG is India’s sole entrance exam for undergraduate medical and dental programs in all government, private, deemed, and central medical colleges.',
      whoShouldApply: 'Students who completed Plus Two with Physics, Chemistry, and Biology/Biotechnology aiming for MBBS, BDS, Ayurveda, Homeopathy, or Nursing degrees.',
      whoConductsIt: 'NTA conducts the all-India examination. CEE Kerala handles 85% state quota counselling for Kerala medical institutions.',
      whyImportant: 'It is the only gateway to enter medical colleges in Kerala (Trivandrum Medical College, Calicut Medical College) and premier national hubs (AIIMS, JIPMER).'
    },

    quickFacts: {
      authority: 'National Testing Agency (NTA)',
      level: 'National Level Exam with State Quota Allotments',
      eligibility: 'Pass in 10+2 with 50% aggregate in PCB (40% for OBC/SC/ST)',
      mode: 'Offline (Pen & Paper OMR)',
      duration: '3 Hours 20 Minutes',
      languages: 'English, Malayalam, Hindi, Tamil, Kannada + 8 regional',
      frequency: 'Once a Year (May)',
      website: 'https://neet.nta.nic.in',
      subjects: 'Physics, Chemistry, Botany, Zoology'
    },

    importantDates: [
      { stage: 'Registration', event: 'Online Application Submission', date: 'February – March 2026', status: 'Completed', detail: 'NTA online portal registration and document uploading.' },
      { stage: 'Admit Card', event: 'Admit Card Release', date: 'May 2026', status: 'Completed', detail: 'City intimation and OMR hall ticket download.' },
      { stage: 'Exam Date', event: 'NEET UG Examination', date: 'May 5, 2026', status: 'Completed', detail: 'Pen & paper exam across 550+ cities.' },
      { stage: 'Answer Key', event: 'Official OMR Key & Challenge Window', date: 'May 25, 2026', status: 'Completed', detail: 'NTA key release and OMR sheet verification.' },
      { stage: 'Result', event: 'NTA NEET Result & Scorecard', date: 'June 2026', status: 'Published', detail: 'All India Rank (AIR) and percentile calculation.' },
      { stage: 'Counselling', event: 'CEE Kerala Medical Option Registration', date: 'July 20, 2026', status: 'Active', detail: 'Kerala 85% state quota option registration and trial allotment.' }
    ],

    eligibility: {
      qualification: 'Passed or appearing in 10+2 / Higher Secondary / CBSE Class 12 with Physics, Chemistry, Biology/Biotechnology, and English as core subjects.',
      minMarks: 'Minimum 50% marks in PCB for General, 40% for SC/ST/OBC, and 45% for PwD candidates.',
      ageLimit: 'Minimum age of 17 years completed on or before December 31 of the admission year. No upper age limit.',
      nationality: 'Indian Nationals, NRIs, OCIs, PIOs, and Foreign Nationals.',
      reservation: 'Kerala State Quota (SEBC 30%, SC 8%, ST 2%, EWS 10%, Differently Abled 5%) & AIQ (OBC 27%, EWS 10%, SC 15%, ST 7.5%).'
    },

    examPattern: {
      subjects: [
        { name: 'Physics', questions: '50 Qs (40 to attempt)', marks: '180 Marks' },
        { name: 'Chemistry', questions: '50 Qs (40 to attempt)', marks: '180 Marks' },
        { name: 'Botany', questions: '50 Qs (40 to attempt)', marks: '180 Marks' },
        { name: 'Zoology', questions: '50 Qs (40 to attempt)', marks: '180 Marks' }
      ],
      totalQuestions: '200 Questions (180 to attempt)',
      totalMarks: '720 Marks',
      negativeMarking: '+4 for correct response, -1 for incorrect response, 0 for unattempted',
      duration: '3 Hours 20 Minutes (200 Minutes)'
    },

    syllabus: [
      { subject: 'Physics', topics: 'Kinematics, Laws of Motion, Work Energy Power, Gravitation, Thermodynamics, Electrostatics, Current Electricity, Optics, Dual Nature of Matter, Semiconductor Devices.', pdfUrl: 'https://neet.nta.nic.in' },
      { subject: 'Chemistry', topics: 'Atomic Structure, Chemical Bonding, Thermodynamics, Equilibrium, Electrochemistry, Hydrocarbons, Coordination Compounds, Biomolecules, Organic Mechanisms.', pdfUrl: 'https://neet.nta.nic.in' },
      { subject: 'Biology (Botany & Zoology)', topics: 'Cell Structure & Function, Diversity in Living World, Plant Physiology, Human Physiology, Genetics & Evolution, Biotechnology, Ecology & Environment.', pdfUrl: 'https://neet.nta.nic.in' }
    ],

    previousPapers: [
      { year: '2025', paperTitle: 'NEET UG 2025 Solved Question Paper Code A-Z', paperLink: 'https://neet.nta.nic.in', answerKeyLink: 'https://neet.nta.nic.in', officialSource: 'NTA Public Archive', fileSize: '3.4 MB' },
      { year: '2024', paperTitle: 'NEET UG 2024 Question Paper & Official Answer Key', paperLink: 'https://neet.nta.nic.in', answerKeyLink: 'https://neet.nta.nic.in', officialSource: 'NTA Public Archive', fileSize: '3.1 MB' },
      { year: '2023', paperTitle: 'NEET UG 2023 Full Question Paper with Solutions', paperLink: 'https://neet.nta.nic.in', answerKeyLink: 'https://neet.nta.nic.in', officialSource: 'NTA Public Archive', fileSize: '2.9 MB' },
      { year: '2022', paperTitle: 'NEET UG 2022 Solved Paper (Malayalam & English)', paperLink: 'https://neet.nta.nic.in', answerKeyLink: 'https://neet.nta.nic.in', officialSource: 'NTA Public Archive', fileSize: '3.2 MB' }
    ],

    counselling: {
      summary: '85% State Quota seats in Kerala are allotted by CEE Kerala via online Centralized Allotment Process (CAP). 15% All India Quota (AIQ) is managed by Medical Counselling Committee (MCC).',
      steps: [
        'Register on CEE Kerala portal (cee.kerala.gov.in) with NEET roll number.',
        'Submit verified documents: SSLC, Plus Two, Nativity, and Category certificates.',
        'Fill and lock college options in order of preference.',
        'View trial allotment results and modify options.',
        'Download seat allotment memo and report to allotted Govt / Self-Financing Medical College.'
      ],
      documents: [
        'NEET UG Scorecard & Admit Card',
        'SSLC & Plus Two Marksheet / Certificate',
        'Kerala Nativity Certificate',
        'Non-Creamy Layer / Community Certificate (for reservation categories)',
        'Physical Fitness Certificate by Registered Medical Practitioner'
      ],
      officialPortal: 'https://cee.kerala.gov.in'
    },

    topColleges: {
      government: [
        { name: 'Govt Medical College Thiruvananthapuram', location: 'Trivandrum, Kerala', approxFee: '₹25,000 / yr', officialWebsite: 'https://tmc.kerala.gov.in', summary: 'Premier medical college in Kerala with 250 MBBS seats and top tertiary care hospital.' },
        { name: 'Govt Medical College Calicut', location: 'Kozhikode, Kerala', approxFee: '₹25,000 / yr', officialWebsite: 'https://govtmedicalcollegekozikkode.ac.in', summary: 'Top-tier medical institution with 250 MBBS seats and extensive clinical research departments.' },
        { name: 'Govt Medical College Kottayam', location: 'Kottayam, Kerala', approxFee: '₹25,000 / yr', officialWebsite: 'https://gmckottayam.edu.in', summary: 'Renowned government medical college offering 175 MBBS seats and post-graduate specialities.' },
        { name: 'Govt Medical College Ernakulam', location: 'Kalamassery, Kochi', approxFee: '₹25,000 / yr', officialWebsite: 'https://cmcernakulam.ac.in', summary: 'Modern government medical institute with 110 MBBS seats serving Central Kerala.' }
      ],
      private: [
        { name: 'Amrita Institute of Medical Sciences (AIMS)', location: 'Kochi, Kerala', approxFee: '₹18,00,000 / yr', officialWebsite: 'https://amrita.edu/hospital', summary: 'NAAC A++ Deemed Medical University with world-class healthcare facilities.' },
        { name: 'Jubilee Mission Medical College', location: 'Thrissur, Kerala', approxFee: '₹7,00,000 / yr (Merit)', officialWebsite: 'https://jubileemission.ac.in', summary: 'Highly reputed private self-financing medical college under Kerala CEE allotment.' },
        { name: 'Pushpagiri Institute of Medical Sciences', location: 'Tiruvalla, Kerala', approxFee: '₹7,00,000 / yr (Merit)', officialWebsite: 'https://pushpagiri.in', summary: 'Established self-financing medical institution with multi-specialty teaching hospital.' }
      ],
      national: [
        { name: 'AIIMS New Delhi', location: 'New Delhi', approxFee: '₹1,628 / yr', officialWebsite: 'https://aiims.edu', summary: 'India’s #1 NIRF Medical Institute. Admission solely based on NEET UG rank.' },
        { name: 'JIPMER Puducherry', location: 'Puducherry', approxFee: '₹12,000 / yr', officialWebsite: 'https://jipmer.edu.in', summary: 'Institute of National Importance offering premier MBBS & medical research degrees.' }
      ]
    },

    careerOpportunities: [
      { title: 'MBBS (Bachelor of Medicine & Bachelor of Surgery)', course: '5.5 Years (Includes 1 Yr Internship)', roles: ['Medical Officer', 'Junior Resident Doctor', 'Civil Surgeon', 'General Practitioner'], description: 'Primary clinical medical qualification enabling practice across India and eligibility for NEET PG.' },
      { title: 'BDS (Bachelor of Dental Surgery)', course: '5 Years', roles: ['Dental Surgeon', 'Orthodontist Specialist', 'Maxillofacial Surgeon'], description: 'Comprehensive dental science degree for clinical dentistry and oral surgery practice.' },
      { title: 'BAMS (Bachelor of Ayurvedic Medicine & Surgery)', course: '5.5 Years', roles: ['Ayurvedic Medical Officer', 'Wellness Consultant', 'Panchakarma Specialist'], description: 'Traditional Indian medicine degree recognised by National Commission for Indian System of Medicine.' },
      { title: 'BHMS (Bachelor of Homeopathic Medicine)', course: '5.5 Years', roles: ['Homeopathic Physician', 'Research Officer'], description: 'Holistic clinical practice in Homeopathy across government and private healthcare.' },
      { title: 'BVSc & AH (Bachelor of Veterinary Science)', course: '5.5 Years', roles: ['Veterinary Surgeon', 'Livestock Development Officer'], description: 'Animal healthcare, livestock management, and veterinary research in Kerala Govt service.' }
    ],

    officialResources: [
      { label: 'Official NTA NEET Portal', type: 'Website', url: 'https://neet.nta.nic.in' },
      { label: 'CEE Kerala Medical Allotment Portal', type: 'Portal', url: 'https://cee.kerala.gov.in' },
      { label: 'NTA Official Information Bulletin PDF', type: 'Brochure', url: 'https://neet.nta.nic.in' },
      { label: 'NMC Official Syllabus Document', type: 'Syllabus', url: 'https://nmc.org.in' },
      { label: 'CEE Kerala Prospectus PDF', type: 'Brochure', url: 'https://cee.kerala.gov.in' },
      { label: 'NTA Helpdesk & Contact Desk', type: 'Contact', url: 'https://neet.nta.nic.in' }
    ],

    faqs: [
      { question: '1. What is NEET UG and who conducts it?', answer: 'NEET UG (National Eligibility cum Entrance Test) is the single entrance examination in India for admission to undergraduate medical (MBBS), dental (BDS), AYUSH (BAMS, BHMS, BSMS), and B.Sc Nursing courses. It is conducted annually by the National Testing Agency (NTA).' },
      { question: '2. Is NEET mandatory for medical admissions in Kerala?', answer: 'Yes, NEET UG rank is mandatory for securing MBBS, BDS, BAMS, BHMS, BSMS, and B.Sc Nursing seats in both Government and Private Self-Financing colleges in Kerala via CEE Kerala counselling.' },
      { question: '3. What is the eligibility age limit for NEET UG?', answer: 'Candidates must be at least 17 years old by December 31 of the admission year. There is no upper age limit for appearing in NEET UG.' },
      { question: '4. What minimum percentage is required in Class 12 for NEET?', answer: 'Candidates must have passed 10+2 with Physics, Chemistry, Biology/Biotechnology, and English with at least 50% aggregate marks in PCB for General, 40% for SC/ST/OBC, and 45% for PwD.' },
      { question: '5. How many times can a candidate appear for NEET UG?', answer: 'There is no restriction on the number of attempts for NEET UG as long as the candidate fulfills the minimum age and educational criteria.' },
      { question: '6. What is the examination pattern and total marks in NEET?', answer: 'NEET UG comprises 200 multiple-choice questions (180 to attempt) across Physics, Chemistry, Botany, and Zoology, totaling 720 marks. Each correct answer carries +4 marks, while incorrect answers carry -1 mark.' },
      { question: '7. How does CEE Kerala conduct medical seat allotments?', answer: 'CEE Kerala releases a state rank list based on NTA NEET UG scores for Kerala domicile students, followed by online option registration and Centralized Allotment Process (CAP).' },
      { question: '8. Can Non-Keralites apply for medical seats in Kerala?', answer: 'Non-Keralites can apply under Non-Keralite Category II (NK-II) for management seats in private self-financing medical colleges. 85% merit state quota seats are strictly reserved for Keralite domicile candidates.' },
      { question: '9. Is NEET score required for B.Sc Nursing in Kerala Government Colleges?', answer: 'Yes, CEE Kerala uses NEET UG scores for allotment to B.Sc Nursing courses in Government Nursing Colleges across Kerala.' },
      { question: '10. What documents are required for CEE Kerala medical verification?', answer: 'Essential documents include NEET Scorecard, SSLC Pass Certificate, Plus Two Marksheet, Kerala Nativity Certificate, and Category/Non-Creamy Layer Certificate (if claiming reservation).' },
      { question: '11. What is the annual tuition fee in Kerala Govt Medical Colleges?', answer: 'The annual tuition fee in Kerala Government Medical Colleges for MBBS is approximately ₹25,000 per year, making higher medical education affordable for merit students.' },
      { question: '12. What is the difference between AIQ 15% and State Quota 85%?', answer: '15% seats in all Government Medical Colleges nationwide are filled through MCC (All India Quota), while the remaining 85% seats are allotted by CEE Kerala for state domicile students.' },
      { question: '13. What is the qualifying percentile for NEET UG?', answer: 'Candidates must secure the 50th percentile for General/EWS, 40th percentile for SC/ST/OBC, and 45th percentile for General-PwD in NEET UG to qualify for counselling.' },
      { question: '14. Can students write NEET in Malayalam?', answer: 'Yes! NEET UG is offered in 13 languages including English, Malayalam, and Hindi. Students can choose Malayalam as their question paper medium during online registration.' },
      { question: '15. Where can I find official NEET notifications and seat allotment lists?', answer: 'All official updates, circulars, and merit lists are published on NTA portal (neet.nta.nic.in) and CEE Kerala portal (cee.kerala.gov.in).' }
    ]
  },

  {
    id: 'jee-main',
    shortCode: 'JEE',
    name: 'JEE Main (Joint Entrance Examination)',
    category: 'Engineering',
    shortSummary: 'National level engineering entrance examination conducted by NTA for admission to NITs, IIITs, GFTIs, and eligibility for JEE Advanced.',
    conductingBody: 'National Testing Agency (NTA) / JoSAA & CSAB Allotment',
    officialWebsite: 'https://jeemain.nta.nic.in',
    latestStatusBadge: 'JoSAA Counselling Round 1 Results Published',
    examFrequency: 'Twice a Year (January & April)',
    examLevel: 'National Level Entrance',
    examMode: 'Computer Based Test (CBT)',
    duration: '3 Hours (180 Minutes)',
    language: '13 Languages including English, Malayalam, Hindi',

    overview: {
      whatIsIt: 'JEE Main is India’s largest engineering entrance test for admission to National Institutes of Technology (like NIT Calicut), IIITs, and premier central engineering colleges.',
      whoShouldApply: 'Students in 10+2 with Physics, Mathematics, and Chemistry/CS aiming for premier engineering and technology institutes nationwide.',
      whoConductsIt: 'NTA conducts the CBT exam. JoSAA (Joint Seat Allocation Authority) manages the centralized counselling process.',
      whyImportant: 'Top ranks in JEE Main grant admission to NIT Calicut and qualify candidates for JEE Advanced (the entrance to IIT Palakkad and all IITs).'
    },

    quickFacts: {
      authority: 'National Testing Agency (NTA)',
      level: 'All India Engineering Entrance',
      eligibility: 'Pass in 10+2 with Physics, Mathematics, and Chemistry/CS (75% for NITs)',
      mode: 'Computer Based Test (CBT)',
      duration: '3 Hours (180 Minutes)',
      languages: 'English, Malayalam, Hindi + 10 regional languages',
      frequency: 'Twice a Year (January & April Sessions)',
      website: 'https://jeemain.nta.nic.in',
      subjects: 'Mathematics, Physics, Chemistry'
    },

    importantDates: [
      { stage: 'Registration', event: 'Session 1 Registration Window', date: 'November – December 2025', status: 'Completed', detail: 'NTA CBT online application submission.' },
      { stage: 'Admit Card', event: 'Session 1 Hall Ticket Release', date: 'January 2026', status: 'Completed', detail: 'CBT exam center allotment.' },
      { stage: 'Exam Date', event: 'JEE Main Session 1 & 2 Exams', date: 'Jan & April 2026', status: 'Completed', detail: 'National CBT exam across multiple shifts.' },
      { stage: 'Answer Key', event: 'NTA Answer Key Challenge Window', date: 'April 2026', status: 'Completed', detail: 'Official key release and normalization.' },
      { stage: 'Result', event: 'NTA Final All India Rank (AIR)', date: 'April 25, 2026', status: 'Published', detail: 'Best score out of two sessions considered.' },
      { stage: 'Counselling', event: 'JoSAA Seat Allotment Round 1', date: 'July 2026', status: 'Active', detail: 'Choice filling and seat allocation for NITs/IIITs.' }
    ],

    eligibility: {
      qualification: 'Passed 10+2 or appearing with Physics, Mathematics, and Chemistry/CS/Biotechnology.',
      minMarks: 'Must score 75% aggregate marks in Class 12 (65% for SC/ST) or be in top 20 percentile of respective board for NIT/IIIT seats.',
      ageLimit: 'No age limit for candidates appearing in JEE Main.',
      nationality: 'Indian Citizens, NRIs, OCIs, PIOs.',
      reservation: 'Home State Quota (50% in NIT Calicut), OBC-NCL 27%, EWS 10%, SC 15%, ST 7.5%, PwD 5%.'
    },

    examPattern: {
      subjects: [
        { name: 'Mathematics', questions: '30 Qs (25 to attempt)', marks: '100 Marks' },
        { name: 'Physics', questions: '30 Qs (25 to attempt)', marks: '100 Marks' },
        { name: 'Chemistry', questions: '30 Qs (25 to attempt)', marks: '100 Marks' }
      ],
      totalQuestions: '90 Questions (75 to attempt)',
      totalMarks: '300 Marks',
      negativeMarking: '+4 for correct answer, -1 for wrong answer (applicable to both MCQs and Numerical Value questions)',
      duration: '3 Hours (180 Minutes)'
    },

    syllabus: [
      { subject: 'Mathematics', topics: 'Sets & Functions, Complex Numbers, Matrices & Determinants, Calculus, Vectors & 3D Geometry, Probability, Coordinate Geometry.', pdfUrl: 'https://jeemain.nta.nic.in' },
      { subject: 'Physics', topics: 'Mechanics, Laws of Motion, Work Power Energy, Gravitation, Electrodynamics, Optics, Thermodynamics, Modern Physics.', pdfUrl: 'https://jeemain.nta.nic.in' },
      { subject: 'Chemistry', topics: 'Atomic Structure, Chemical Bonding, Equilibrium, Electrochemistry, Organic Mechanisms, Coordination Compounds, Hydrocarbons.', pdfUrl: 'https://jeemain.nta.nic.in' }
    ],

    previousPapers: [
      { year: '2025', paperTitle: 'JEE Main 2025 Solved Shift Question Papers (Jan & April)', paperLink: 'https://jeemain.nta.nic.in', answerKeyLink: 'https://jeemain.nta.nic.in', officialSource: 'NTA Public Archive', fileSize: '4.8 MB' },
      { year: '2024', paperTitle: 'JEE Main 2024 Official Shift Papers & Answer Keys', paperLink: 'https://jeemain.nta.nic.in', answerKeyLink: 'https://jeemain.nta.nic.in', officialSource: 'NTA Public Archive', fileSize: '4.2 MB' },
      { year: '2023', paperTitle: 'JEE Main 2023 Solved Paper Collection', paperLink: 'https://jeemain.nta.nic.in', answerKeyLink: 'https://jeemain.nta.nic.in', officialSource: 'NTA Public Archive', fileSize: '3.9 MB' }
    ],

    counselling: {
      summary: 'Centralized counselling is conducted by JoSAA (Joint Seat Allocation Authority) for 31 NITs, 26 IIITs, and 38 GFTIs across 6 rounds.',
      steps: [
        'Register on JoSAA online portal (josaa.nic.in) using JEE Main application number.',
        'Fill options for NIT Calicut, IIIT Kottayam, and national institutes.',
        'Lock choice selections before the official deadline.',
        'Check round-by-round seat allocation results.',
        'Accept seat, pay document verification fee, and upload certificates online.'
      ],
      documents: [
        'JEE Main Scorecard & Admit Card',
        'Class 10 & Class 12 Statement of Marks',
        'Category Certificate (OBC-NCL / EWS / SC / ST)',
        'Medical Fitness Certificate',
        'Proof of Seat Acceptance Fee Payment'
      ],
      officialPortal: 'https://josaa.nic.in'
    },

    topColleges: {
      government: [
        { name: 'National Institute of Technology Calicut (NITC)', location: 'Kozhikode, Kerala', approxFee: '₹1,35,000 / yr', officialWebsite: 'https://nitc.ac.in', summary: 'Premier NIT with 50% Home State quota reservation for Kerala candidates.' },
        { name: 'Indian Institute of Information Technology Kottayam (IIITK)', location: 'Kottayam, Kerala', approxFee: '₹2,20,000 / yr', officialWebsite: 'https://iiitkottayam.ac.in', summary: 'Specialized central IIIT offering computer science, AI, and cybersecurity B.Tech programs.' }
      ],
      private: [
        { name: 'Amrita School of Engineering', location: 'Kollam / Coimbatore', approxFee: '₹2,50,000 / yr', officialWebsite: 'https://amrita.edu', summary: 'Top-ranked private engineering institute accepting JEE Main scores for B.Tech merit seats.' }
      ],
      national: [
        { name: 'NIT Trichy', location: 'Tiruchirappalli, Tamil Nadu', approxFee: '₹1,40,000 / yr', officialWebsite: 'https://nitt.edu', summary: '#1 ranked National Institute of Technology in India.' },
        { name: 'IIT Palakkad', location: 'Palakkad, Kerala', approxFee: '₹2,20,000 / yr', officialWebsite: 'https://iitpkd.ac.in', summary: 'Premier IIT in Kerala (admission via JEE Advanced for top JEE Main rankers).' }
      ]
    },

    careerOpportunities: [
      { title: 'B.Tech in Computer Science & AI', course: '4 Years (8 Semesters)', roles: ['Software Engineer', 'AI/ML Architect', 'Cloud Solution Specialist'], description: 'High-demand tech degree leading to top placement offers in global software hubs.' },
      { title: 'B.Tech in Electronics & Communication', course: '4 Years', roles: ['VLSI Design Engineer', 'Embedded Systems Engineer', 'Telecom Analyst'], description: 'Hardware and communications engineering specialization for tech and chip design majors.' },
      { title: 'B.Tech in Mechanical / Civil Engineering', course: '4 Years', roles: ['Core Design Engineer', 'PSU Engineer (ISRO/IOCL/NTPC)', 'Public Works Officer'], description: 'Core engineering streams leading to PSU recruitments via GATE and engineering services.' }
    ],

    officialResources: [
      { label: 'Official NTA JEE Main Portal', type: 'Website', url: 'https://jeemain.nta.nic.in' },
      { label: 'JoSAA Counselling Portal', type: 'Portal', url: 'https://josaa.nic.in' },
      { label: 'NTA Official Information Brochure', type: 'Brochure', url: 'https://jeemain.nta.nic.in' },
      { label: 'Official JEE Main Syllabus PDF', type: 'Syllabus', url: 'https://jeemain.nta.nic.in' }
    ],

    faqs: [
      { question: '1. What is JEE Main and who conducts it?', answer: 'JEE Main is the national engineering entrance exam conducted by the National Testing Agency (NTA) for admission to NITs, IIITs, and CFTIs, and serves as the screening test for JEE Advanced.' },
      { question: '2. Does NIT Calicut have a reservation for Kerala students?', answer: 'Yes! 50% of the total seats in NIT Calicut are reserved under the Home State (HS) Quota for students who completed Class 12 in Kerala.' },
      { question: '3. Is the 75% eligibility criteria mandatory for JEE Main?', answer: 'Yes, for admission to NITs, IIITs, and GFTIs through JoSAA, candidates must score at least 75% aggregate marks in Class 12 (65% for SC/ST) or be in the top 20 percentile of their respective board.' },
      { question: '4. How many sessions of JEE Main are held every year?', answer: 'JEE Main is conducted in two sessions per year (Session 1 in January and Session 2 in April). Candidates can appear in either or both sessions.' },
      { question: '5. Which score is considered if a candidate appears in both sessions?', answer: 'If a candidate appears in both sessions, the NTA takes the best of the two NTA percentile scores for final All India Rank (AIR) preparation.' },
      { question: '6. What is the total marks and pattern of JEE Main?', answer: 'The paper comprises 90 questions (75 to attempt) in Physics, Chemistry, and Mathematics, totaling 300 marks. There is a negative marking of -1 for incorrect answers in both MCQs and Numerical Value questions.' },
      { question: '7. How many attempts are allowed for JEE Main?', answer: 'Candidates can appear in JEE Main for 3 consecutive years starting from the year they pass Class 12.' },
      { question: '8. What is JoSAA counselling?', answer: 'JoSAA (Joint Seat Allocation Authority) conducts centralized online counselling across 6 rounds to allocate engineering seats in IITs, NITs, IIITs, and GFTIs based on JEE rank.' },
      { question: '9. Can I write JEE Main in Malayalam?', answer: 'Yes, NTA offers JEE Main in 13 languages including Malayalam, English, and Hindi for test centers located in Kerala.' },
      { question: '10. What is the cutoff rank for NIT Calicut Computer Science?', answer: 'Closing ranks vary each year, but under Home State General Quota, B.Tech Computer Science typically closes around 4,000–6,000 AIR.' },
      { question: '11. How can I appear for JEE Advanced?', answer: 'The top 2,50,000 rankers in JEE Main across all categories are eligible to register and appear for JEE Advanced for IIT admissions.' },
      { question: '12. Are calculators allowed during the JEE Main CBT exam?', answer: 'No, electronic devices and physical calculators are strictly prohibited. An on-screen virtual calculator is not provided for Paper 1.' },
      { question: '13. What is the difference between NTA Percentile score and raw marks?', answer: 'NTA Percentile score indicates the percentage of candidates who scored equal to or below that score in a shift, calculated via normalization.' },
      { question: '14. Can Class 12 appearing candidates write JEE Main?', answer: 'Yes, candidates appearing in their Class 12 or equivalent board examinations are eligible to write JEE Main.' },
      { question: '15. Where can I download official JEE Main answer keys?', answer: 'Official answer keys, response sheets, and scorecards can be downloaded directly from jeemain.nta.nic.in.' }
    ]
  },

  {
    id: 'keam-engg',
    shortCode: 'KEAM',
    name: 'KEAM (Kerala Engineering Architecture Medical)',
    category: 'Engineering',
    shortSummary: 'State-level entrance examination conducted by CEE Kerala for admission to B.Tech, B.Pharm, and Architecture merit seats across Kerala.',
    conductingBody: 'Commissioner for Entrance Examinations (CEE Kerala)',
    officialWebsite: 'https://cee.kerala.gov.in',
    latestStatusBadge: 'Trial Seat Allotment Results Out',
    examFrequency: 'Annual (May/June)',
    examLevel: 'State Level Entrance',
    examMode: 'Computer Based Test (CBT Mode)',
    duration: '2.5 Hours (150 Minutes)',
    language: 'English',

    overview: {
      whatIsIt: 'KEAM is Kerala’s premier state engineering entrance exam for admission to government, government-aided, and private self-financing engineering colleges in Kerala.',
      whoShouldApply: 'Kerala domicile students who completed Plus Two with Physics, Mathematics, and Chemistry/CS.',
      whoConductsIt: 'CEE Kerala conducts the exam and manages the Single Window Centralized Allotment Process (CAP).',
      whyImportant: 'It is the primary channel to secure government merit engineering seats in CET Trivandrum, GEC Thrissur, and TKM Kollam at nominal Govt fees.'
    },

    quickFacts: {
      authority: 'CEE Kerala (Govt of Kerala)',
      level: 'State Level Entrance',
      eligibility: 'Pass in 10+2 with 45% aggregate in PCM/CS (40% for reservation categories)',
      mode: 'Computer Based Test (CBT)',
      duration: '2 Hours 30 Minutes',
      languages: 'English',
      frequency: 'Once a Year (May/June)',
      website: 'https://cee.kerala.gov.in',
      subjects: 'Mathematics, Physics, Chemistry'
    },

    importantDates: [
      { stage: 'Registration', event: 'Online Application Window', date: 'March – April 2026', status: 'Completed', detail: 'CEE Kerala candidate registration and certificate uploading.' },
      { stage: 'Admit Card', event: 'Admit Card Download', date: 'May 2026', status: 'Completed', detail: 'Admit card download via CEE candidate portal.' },
      { stage: 'Exam Date', event: 'KEAM CBT Entrance Exam', date: 'June 5–9, 2026', status: 'Completed', detail: 'Statewide Computer Based Test.' },
      { stage: 'Answer Key', event: 'Answer Key & Normalisation Notice', date: 'June 20, 2026', status: 'Completed', detail: 'Publication of answer keys and objection review.' },
      { stage: 'Result', event: 'Engineering Rank List Publication', date: 'July 12, 2026', status: 'Published', detail: '50:50 score normalization with 12th PCM marks.' },
      { stage: 'Counselling', event: 'Trial & Phase 1 Seat Allotment', date: 'July 24, 2026', status: 'Active', detail: 'Option registration and seat allotment memo issuance.' }
    ],

    eligibility: {
      qualification: 'Pass in Higher Secondary Examination (Kerala Board) or CBSE/ICSE 12th with Physics and Mathematics as compulsory subjects.',
      minMarks: '45% marks in Physics, Chemistry, and Mathematics put together (40% for SEBC, PwD, SC/ST).',
      ageLimit: 'Minimum 17 years completed as of December 31, 2026. No upper age limit.',
      nationality: 'Candidates must be of Indian origin. Categorized into Keralite, Non-Keralite I (NK-I), Non-Keralite II (NK-II).',
      reservation: 'State reservation for Ezhava, Muslim, OBH, LC, Viswakarma, Dheevara, SC, ST, EWS, and Special Quotas.'
    },

    examPattern: {
      subjects: [
        { name: 'Mathematics', questions: '75 Qs', marks: '300 Marks' },
        { name: 'Physics & Chemistry', questions: '75 Qs (45 Physics + 30 Chem)', marks: '300 Marks' }
      ],
      totalQuestions: '150 Questions',
      totalMarks: '600 Marks',
      negativeMarking: '+4 for correct answer, -1 for wrong answer',
      duration: '2.5 Hours (150 Minutes)'
    },

    syllabus: [
      { subject: 'Mathematics', topics: 'Algebra, Trigonometry, Coordinate Geometry, Differential & Integral Calculus, Matrices & Determinants, Vector Algebra, Probability.', pdfUrl: 'https://cee.kerala.gov.in' },
      { subject: 'Physics', topics: 'Units & Measurements, Laws of Motion, Work Power Energy, Heat & Thermodynamics, Current Electricity, Magnetism, Optics, Modern Physics.', pdfUrl: 'https://cee.kerala.gov.in' },
      { subject: 'Chemistry', topics: 'Basic Concepts of Chemistry, Atomic Structure, Periodic Table, Electrochemistry, Chemical Equilibrium, Organic Chemistry Reactions.', pdfUrl: 'https://cee.kerala.gov.in' }
    ],

    previousPapers: [
      { year: '2025', paperTitle: 'KEAM 2025 CBT Official Question Paper & Key', paperLink: 'https://cee.kerala.gov.in', answerKeyLink: 'https://cee.kerala.gov.in', officialSource: 'CEE Kerala Archive', fileSize: '2.6 MB' },
      { year: '2024', paperTitle: 'KEAM 2024 Engineering Paper & Solved Keys', paperLink: 'https://cee.kerala.gov.in', answerKeyLink: 'https://cee.kerala.gov.in', officialSource: 'CEE Kerala Archive', fileSize: '2.4 MB' },
      { year: '2023', paperTitle: 'KEAM 2023 Paper 1 & Paper 2 Question Bank', paperLink: 'https://cee.kerala.gov.in', answerKeyLink: 'https://cee.kerala.gov.in', officialSource: 'CEE Kerala Archive', fileSize: '2.8 MB' }
    ],

    counselling: {
      summary: 'Centralized Allotment Process (CAP) conducted online via CEE Kerala candidate portal across 3 main allotment rounds.',
      steps: [
        'Log in to CEE candidate portal using Application Number and Password.',
        'Register engineering options in order of preference.',
        'Check Trial Allotment result to evaluate allotment probability.',
        'Rearrange or add options prior to Phase 1 final allotment.',
        'Download allotment memo and pay tuition fee online / at designated Head Post Offices in Kerala.'
      ],
      documents: [
        'KEAM Admit Card & Candidate Data Sheet',
        'SSLC Pass Certificate (Proof of Date of Birth)',
        'Plus Two / Class 12 Mark List',
        'Nativity Certificate (Keralite status)',
        'Non-Creamy Layer / Community Certificate'
      ],
      officialPortal: 'https://cee.kerala.gov.in'
    },

    topColleges: {
      government: [
        { name: 'College of Engineering Trivandrum (CET)', location: 'Thiruvananthapuram', approxFee: '₹8,500 / yr', officialWebsite: 'https://cet.ac.in', summary: 'Kerala’s flagship government engineering college established in 1939 with outstanding placement records.' },
        { name: 'Government Engineering College Thrissur (GECT)', location: 'Thrissur, Kerala', approxFee: '₹8,500 / yr', officialWebsite: 'https://gectcr.ac.in', summary: 'Premier government engineering college known for research, labs, and top merit admissions.' },
        { name: 'Government Engineering College Barton Hill', location: 'Trivandrum, Kerala', approxFee: '₹8,500 / yr', officialWebsite: 'https://gecbh.ac.in', summary: 'Top urban Govt engineering college offering CS, ECE, IT, and Mechanical specializations.' }
      ],
      private: [
        { name: 'TKM College of Engineering (Govt-Aided)', location: 'Kollam, Kerala', approxFee: '₹8,500 / yr', officialWebsite: 'https://tkmce.ac.in', summary: 'First Govt-Aided engineering college in Kerala with top NAAC A+ accreditation.' },
        { name: 'Rajagiri School of Engineering & Technology (RSET)', location: 'Kochi, Kerala', approxFee: '₹65,000 / yr (Merit)', officialWebsite: 'https://rajagiritech.ac.in', summary: 'Leading self-financing engineering institution affiliated with KTU.' }
      ],
      national: [
        { name: 'Model Engineering College (MEC)', location: 'Thrikkakara, Kochi', approxFee: '₹35,000 / yr', officialWebsite: 'https://mec.ac.in', summary: 'IHRD Government initiative offering exceptional B.Tech placements under KEAM allotment.' }
      ]
    },

    careerOpportunities: [
      { title: 'B.Tech in Computer Science', course: '4 Years', roles: ['Software Engineer', 'Full Stack Developer', 'Cyber Security Specialist'], description: 'Primary tech degree leading to campus recruitment by top IT multinationals in Technopark & Infopark.' },
      { title: 'B.Tech in Electrical / Electronics', course: '4 Years', roles: ['Power Systems Engineer', 'Automation Specialist', 'KSEB Assistant Engineer'], description: 'Core electrical & electronics stream enabling eligibility for KSEB & PWD state engineering recruitments.' },
      { title: 'B.Pharm (Bachelor of Pharmacy)', course: '4 Years', roles: ['Drug Inspector', 'Clinical Pharmacist', 'Pharmaceutical R&D Specialist'], description: 'Pharmaceutical science course under KEAM allotment for healthcare and regulatory careers.' }
    ],

    officialResources: [
      { label: 'CEE Kerala Official Portal', type: 'Website', url: 'https://cee.kerala.gov.in' },
      { label: 'KEAM Official Prospectus PDF', type: 'Brochure', url: 'https://cee.kerala.gov.in' },
      { label: 'KEAM Detailed Syllabus Document', type: 'Syllabus', url: 'https://cee.kerala.gov.in' },
      { label: 'CEE Option Registration Portal', type: 'Portal', url: 'https://cee.kerala.gov.in' }
    ],

    faqs: [
      { question: '1. What is KEAM and who conducts it?', answer: 'KEAM (Kerala Engineering Architecture Medical) is the state entrance examination conducted by the Commissioner for Entrance Examinations (CEE Kerala) for admission to B.Tech, B.Pharm, and Architecture courses in Kerala.' },
      { question: '2. How is the KEAM Engineering Rank list calculated?', answer: 'The KEAM Engineering Rank list is prepared by giving equal weightage (50:50) to the marks obtained in the KEAM CBT entrance exam and the marks obtained in Class 12 PCM (Physics, Chemistry, Math).' },
      { question: '3. What is the annual tuition fee in Kerala Govt Engineering Colleges?', answer: 'The annual tuition fee in Government Engineering Colleges under KEAM (like CET Trivandrum, GEC Thrissur) is approximately ₹8,500 per year.' },
      { question: '4. Is KEAM conducted online (CBT) or offline?', answer: 'Starting recently, KEAM is conducted as a Computer Based Test (CBT) across designated exam centers in Kerala and select cities outside.' },
      { question: '5. Who is eligible to participate in KEAM Centralized Allotment (CAP)?', answer: 'Candidates categorized as Keralites are eligible for communal/special reservations and fee concessions in Government seats. Non-Keralites can apply for specific self-financing quota seats.' },
      { question: '6. What is the exam duration and pattern of KEAM CBT?', answer: 'The exam is 2.5 hours long (150 minutes) and contains 150 questions (75 Mathematics, 45 Physics, 30 Chemistry) totaling 600 marks.' },
      { question: '7. What is the negative marking scheme in KEAM?', answer: 'Each correct answer earns +4 marks, while each incorrect response incurs a penalty of -1 mark.' },
      { question: '8. Is NEET required for KEAM B.Pharm admissions?', answer: 'No, admission to B.Pharm in Kerala is based on the rank list prepared from the Physics and Chemistry papers of the KEAM entrance exam.' },
      { question: '9. How many rounds of option registration happen in KEAM?', answer: 'CEE Kerala typically conducts a Trial Allotment followed by 3 main allotment rounds and a final Mop-up / Spot admission round.' },
      { question: '10. What is the minimum age limit for KEAM?', answer: 'Candidates must complete 17 years of age on or before December 31 of the admission year.' },
      { question: '11. How can I download my KEAM Allotment Memo?', answer: 'Logged-in candidates can download their seat allotment memo directly from the CEE Kerala portal under their candidate profile.' },
      { question: '12. Can CBSE Class 12 students apply for KEAM?', answer: 'Yes, students passing 12th from CBSE, ICSE, Kerala State Board, or equivalent recognized boards are eligible for KEAM.' },
      { question: '13. What is Trial Allotment in KEAM?', answer: 'Trial allotment gives candidates a mock preview of their seat allotment based on initial option entries, allowing them to modify options before Phase 1.' },
      { question: '14. Where do I pay the fee after getting KEAM seat allotment?', answer: 'Fees can be paid online via the CEE candidate portal or in person at designated Head Post Offices in Kerala.' },
      { question: '15. Where can I find official KEAM rank lists and circulars?', answer: 'All official rank lists, notifications, and seat matrix PDFs are published exclusively on cee.kerala.gov.in.' }
    ]
  },

  {
    id: 'kerala-psc-exam',
    shortCode: 'PSC',
    name: 'Kerala PSC (Public Service Commission Examinations)',
    category: 'Government Jobs',
    shortSummary: 'State-level recruitment examinations conducted by Kerala PSC for administrative, police, clerical, and gazetted posts across Kerala Govt service.',
    conductingBody: 'Kerala Public Service Commission (Kerala PSC)',
    officialWebsite: 'https://keralapsc.gov.in',
    latestStatusBadge: 'LDC 2026 Hall Ticket Download Active',
    examFrequency: 'Multiple Recruitment Bulletins Throughout the Year',
    examLevel: 'State Level Government Recruitment',
    examMode: 'OMR Sheet / Online CBT Mode',
    duration: '1 Hour 15 Minutes (75 Minutes)',
    language: 'Malayalam & English (Tamil/Kannada options)',

    overview: {
      whatIsIt: 'Kerala PSC is the constitutional body responsible for selecting candidates for civil service and government department posts in the state of Kerala.',
      whoShouldApply: 'Kerala residents aged 18–36 (with age relaxation for SC/ST/OBC) holding 10th, Plus Two, or University Degrees.',
      whoConductsIt: 'Kerala PSC conducts OMR and online examinations, followed by certificate verification and rank list publication.',
      whyImportant: 'Qualifying Kerala PSC examinations secures permanent Kerala government service with structured pay scales, DA, and pension benefits.'
    },

    quickFacts: {
      authority: 'Kerala Public Service Commission',
      level: 'State Govt Service Recruitment',
      eligibility: '10th Pass (LDC) / Any Degree (Degree Level Posts / KAS)',
      mode: 'OMR / Online CBT',
      duration: '1 Hour 15 Minutes (75 Minutes)',
      languages: 'Malayalam & English',
      frequency: 'Continuous Recruitment Notifications',
      website: 'https://keralapsc.gov.in',
      subjects: 'GK, Current Affairs, Math, English, Malayalam'
    },

    importantDates: [
      { stage: 'Registration', event: 'LDC 2026 Official Notification', date: 'December 2025', status: 'Completed', detail: 'Notification release on PSC Thulasi OTR portal.' },
      { stage: 'Admit Card', event: 'Confirmation & Hall Ticket Release', date: 'July 24, 2026', status: 'Active', detail: 'Hall ticket download via candidate OTR profile.' },
      { stage: 'Exam Date', event: 'LDC 2026 Prelims OMR Exam', date: 'August 16, 2026', status: 'Upcoming', detail: 'District-wise written OMR examination.' },
      { stage: 'Answer Key', event: 'Provisional Answer Key Release', date: 'August 18, 2026', status: 'Upcoming', detail: 'Publication of official OMR answer key on PSC site.' },
      { stage: 'Result', event: 'Shortlist & Certificate Verification', date: 'October 2026', status: 'Upcoming', detail: 'Publishing of district-wise probability lists.' },
      { stage: 'Counselling', event: 'Final Rank List & Advice Letter', date: 'December 2026', status: 'Upcoming', detail: 'District office document verification and appointment advice.' }
    ],

    eligibility: {
      qualification: 'Lower Division Clerk (LDC): SSLC / 10th Pass. Secretariat Assistant / Sub Inspector / KAS: Bachelor Degree in any discipline from a recognized University.',
      minMarks: 'Pass mark in qualifying SSLC / Degree examination.',
      ageLimit: '18 to 36 years. Upper age relaxation up to 39 years for OBC and 41 years for SC/ST candidates.',
      nationality: 'Indian Citizen, Resident of Kerala.',
      reservation: 'Reservation as per Kerala State Govt Rules for Ezhava, Muslim, LC/AI, Viswakarma, OBC, SC, ST, EWS, and Differently Abled candidates.'
    },

    examPattern: {
      subjects: [
        { name: 'General Knowledge & Kerala History', questions: '50 Qs', marks: '50 Marks' },
        { name: 'Simple Arithmetic & Mental Ability', questions: '20 Qs', marks: '20 Marks' },
        { name: 'General English', questions: '20 Qs', marks: '20 Marks' },
        { name: 'Regional Language (Malayalam/Tamil)', questions: '10 Qs', marks: '10 Marks' }
      ],
      totalQuestions: '100 Objective MCQs',
      totalMarks: '100 Marks',
      negativeMarking: '+1 for correct answer, -0.33 (1/3rd) for wrong answer',
      duration: '1 Hour 15 Minutes (75 Minutes)'
    },

    syllabus: [
      { subject: 'General Knowledge & Kerala History', topics: 'Kerala Renaissance Leaders, Freedom Movement, Kerala Geography, Rivers, Forests, Panchayati Raj, Constitution of India, Current Affairs.', pdfUrl: 'https://keralapsc.gov.in' },
      { subject: 'Simple Arithmetic & Mental Ability', topics: 'Numbers, LCM & HCF, Fractions, Decimals, Percentage, Simple & Compound Interest, Time & Work, Coding-Decoding, Series.', pdfUrl: 'https://keralapsc.gov.in' },
      { subject: 'General English & Malayalam', topics: 'English Grammar, Tenses, Prepositions, Synonyms, Vocabulary, Malayalam Grammar, Translation, Proverbs & Idioms.', pdfUrl: 'https://keralapsc.gov.in' }
    ],

    previousPapers: [
      { year: '2025', paperTitle: 'Kerala PSC LDC Official Solved OMR Paper', paperLink: 'https://keralapsc.gov.in', answerKeyLink: 'https://keralapsc.gov.in', officialSource: 'Kerala PSC Archive', fileSize: '1.8 MB' },
      { year: '2024', paperTitle: 'Kerala PSC Degree Level Prelims Question Paper', paperLink: 'https://keralapsc.gov.in', answerKeyLink: 'https://keralapsc.gov.in', officialSource: 'Kerala PSC Archive', fileSize: '2.1 MB' },
      { year: '2023', paperTitle: 'Sub Inspector (SI) Exec Official Question Paper', paperLink: 'https://keralapsc.gov.in', answerKeyLink: 'https://keralapsc.gov.in', officialSource: 'Kerala PSC Archive', fileSize: '1.9 MB' }
    ],

    counselling: {
      summary: 'Certificate verification is conducted at Kerala PSC District Offices / Head Office, followed by official Advice Letter issuance for Govt service appointment.',
      steps: ['Create profile on Kerala PSC OTR Thulasi portal.', 'Submit online application and confirmation for notified post.', 'Appear for Prelims and Mains OMR/CBT examinations.', 'Attend One-Time Document Verification at designated PSC District Office.', 'Receive official PSC Advice Letter upon rank list publication.']
    },

    topColleges: {
      government: [
        { name: 'Kerala Govt Secretariat Thiruvananthapuram', location: 'Trivandrum, Kerala', approxFee: 'N/A (Govt Employment)', officialWebsite: 'https://kerala.gov.in', summary: 'Administrative headquarters of Kerala State Government for Secretariat Assistants.' },
        { name: 'Kerala Revenue Department (14 Districts)', location: 'Statewide Kerala', approxFee: 'N/A (Govt Employment)', officialWebsite: 'https://keralapsc.gov.in', summary: 'District Collectorates and Taluk Offices recruiting LDC and Village Field Assistants.' }
      ],
      private: [],
      national: []
    },

    careerOpportunities: [
      { title: 'Lower Division Clerk (LDC)', course: '10th Pass Base Entry', roles: ['Clerical Officer', 'Senior Clerk', 'Junior Superintendent'], description: 'Permanent state government job with pay scale ₹26,500 – ₹60,700 plus DA & HRA.' },
      { title: 'Sub Inspector of Police (SI)', course: 'Graduate Entry', roles: ['Station House Officer', 'Circle Inspector', 'DySP'], description: 'Executive police service position with structured career progression.' },
      { title: 'Kerala Administrative Service (KAS)', course: 'Competitive Degree Selection', roles: ['Gazetted Executive Officer', 'Under Secretary', 'District Level Officer'], description: 'Kerala’s flagship civil service cadre for senior administrative policy making.' }
    ],

    officialResources: [
      { label: 'Kerala PSC Official Portal', type: 'Website', url: 'https://keralapsc.gov.in' },
      { label: 'PSC One Time Registration (Thulasi)', type: 'Portal', url: 'https://thulasi.psc.kerala.gov.in' },
      { label: 'PSC Official Examination Calendar', type: 'Brochure', url: 'https://keralapsc.gov.in' },
      { label: 'Official Syllabus Archive', type: 'Syllabus', url: 'https://keralapsc.gov.in' }
    ],

    faqs: [
      { question: '1. What is Kerala PSC One-Time Registration (OTR)?', answer: 'One-Time Registration (OTR) on the Thulasi portal (thulasi.psc.kerala.gov.in) is mandatory for all job seekers in Kerala to apply for any Kerala PSC notification.' },
      { question: '2. Is there any application fee for Kerala PSC exams?', answer: 'No, Kerala PSC does not charge any application fee for applying to government recruitment examinations.' },
      { question: '3. What is the qualification required for Kerala PSC LDC?', answer: 'The educational qualification for Lower Division Clerk (LDC) is SSLC / 10th Standard Pass from a recognized board.' },
      { question: '4. What is the age limit for Kerala PSC general candidates?', answer: 'The general age limit is 18 to 36 years. OBC candidates get 3 years age relaxation (up to 39), and SC/ST candidates get 5 years (up to 41).' },
      { question: '5. How do I submit my confirmation for Kerala PSC exams?', answer: 'Candidates must log in to their Thulasi profile during the designated confirmation window (usually 2 months before exam) and click "Submit Confirmation".' },
      { question: '6. What happens if I forget to submit exam confirmation?', answer: 'If a candidate fails to submit confirmation within the deadline, their application will be rejected, and hall tickets will not be generated.' },
      { question: '7. What is the exam format for PSC LDC and Secretariat Assistant?', answer: 'The exam is an objective OMR or online CBT test consisting of 100 questions to be solved in 1 hour and 15 minutes (75 minutes).' },
      { question: '8. What is the negative marking for wrong answers in PSC exams?', answer: 'Each correct response awards 1 mark, while an incorrect response deducts 0.33 marks (1/3rd).' },
      { question: '9. Can I write Kerala PSC exams in Malayalam?', answer: 'Yes! Questions for general knowledge, arithmetic, and regional language sections are available in Malayalam.' },
      { question: '10. What is KAS (Kerala Administrative Service)?', answer: 'KAS is Kerala’s premier gazetted civil service recruitment for selecting top executive administrative officers across departments.' },
      { question: '11. How long is a Kerala PSC Rank List valid?', answer: 'A Kerala PSC Rank List is normally valid for a minimum period of 1 year and a maximum period of 3 years or until a new list is published.' },
      { question: '12. What is an Advice Letter in PSC recruitment?', answer: 'An Advice Letter is the official appointment recommendation issued by Kerala PSC to the candidate and government department.' },
      { question: '13. Where can I download my PSC admission ticket (hall ticket)?', answer: 'Hall tickets can be downloaded exclusively from candidate profiles on the Thulasi portal (thulasi.psc.kerala.gov.in).' },
      { question: '14. What documents are required for PSC certificate verification?', answer: 'Original SSLC Book, Plus Two/Degree Certificate, ID Proof (Aadhaar), and Non-Creamy Layer / Community Certificate (for reservation).' },
      { question: '15. How can I stay updated on upcoming Kerala PSC notifications?', answer: 'You can track all live notifications, exam calendars, and result announcements on keralapsc.gov.in and eKlick Competitive Exams Hub.' }
    ]
  },

  {
    id: 'upsc-cse',
    shortCode: 'UPSC',
    name: 'UPSC Civil Services Examination (CSE)',
    category: 'Government Jobs',
    shortSummary: 'Premier national civil services examination conducted by UPSC for IAS, IPS, IFS, IRS, and central Group A administrative positions.',
    conductingBody: 'Union Public Service Commission (UPSC)',
    officialWebsite: 'https://upsc.gov.in',
    latestStatusBadge: 'CSE Mains DAF-I Application Window Open',
    examFrequency: 'Annual (Prelims in May/June)',
    examLevel: 'All India Civil Services Recruitment',
    examMode: 'Offline Pen & Paper (Prelims OMR + Mains Descriptive + Interview)',
    duration: 'Multi-stage (Prelims 2 Papers x 2 Hours)',
    language: 'English & Hindi (Mains written in 22 Scheduled Languages)',

    overview: {
      whatIsIt: 'UPSC Civil Services Exam is India’s prestigious nationwide exam for recruitment to IAS, IPS, IFS, IRS, and allied central civil services.',
      whoShouldApply: 'Graduates in any discipline aged 21 to 32 aiming for top administrative leadership roles in Indian governance.',
      whoConductsIt: 'Union Public Service Commission (UPSC), New Delhi.',
      whyImportant: 'It grants entry into the Indian Administrative Service (IAS) and Indian Police Service (IPS).'
    },

    quickFacts: {
      authority: 'Union Public Service Commission (UPSC)',
      level: 'National All India Service',
      eligibility: 'Bachelor’s Degree in any discipline',
      mode: 'Prelims (OMR) + Mains (Written) + Personality Test',
      duration: 'Prelims 4 Hours Total | Mains 3 Days',
      languages: 'English & Hindi (Mains in 22 languages)',
      frequency: 'Once a Year',
      website: 'https://upsc.gov.in',
      subjects: 'GS, CSAT, Optional Subject'
    },

    importantDates: [
      { stage: 'Registration', event: 'UPSC CSE Notification & Registration', date: 'February 2026', status: 'Completed', detail: 'Online application via upsc.gov.in.' },
      { stage: 'Exam Date', event: 'Civil Services Prelims Exam', date: 'May 26, 2026', status: 'Completed', detail: 'GS Paper I & CSAT Paper II nationwide.' },
      { stage: 'Result', event: 'Prelims Result & DAF-I Window', date: 'July 2026', status: 'Active', detail: 'Detailed Application Form for Mains qualified candidates.' },
      { stage: 'Counselling', event: 'CSE Mains Examination & Interviews', date: 'September 2026', status: 'Upcoming', detail: 'Descriptive written papers followed by UPSC interview.' }
    ],

    eligibility: {
      qualification: 'Graduate degree in any discipline from a recognized University.',
      minMarks: 'Pass mark in degree.',
      ageLimit: '21 to 32 years (Relaxation: 3 years for OBC, 5 years for SC/ST).',
      nationality: 'Citizen of India for IAS & IPS.',
      reservation: 'EWS 10%, OBC 27%, SC 15%, ST 7.5%, PwBD.'
    },

    examPattern: {
      subjects: [
        { name: 'Prelims GS Paper I', questions: '100 Qs', marks: '200 Marks' },
        { name: 'Prelims CSAT Paper II', questions: '80 Qs', marks: '200 Marks (Qualifying 33%)' }
      ],
      totalQuestions: '180 Questions',
      totalMarks: '400 Marks (Prelims)',
      negativeMarking: '-0.66 marks for GS Paper I, -0.83 marks for CSAT',
      duration: '2 Hours per Paper'
    },

    syllabus: [
      { subject: 'GS Paper I (Prelims)', topics: 'Current events of national & international importance, History of India, Indian & World Geography, Indian Polity & Governance, Economic Development, General Science.', pdfUrl: 'https://upsc.gov.in' },
      { subject: 'CSAT Paper II (Prelims)', topics: 'Comprehension, Interpersonal Skills, Logical Reasoning, Decision Making, Basic Numeracy (Class 10 level), Data Interpretation.', pdfUrl: 'https://upsc.gov.in' }
    ],

    previousPapers: [
      { year: '2025', paperTitle: 'UPSC CSE Prelims GS Paper I & CSAT Official Solved Paper', paperLink: 'https://upsc.gov.in', answerKeyLink: 'https://upsc.gov.in', officialSource: 'UPSC Archive', fileSize: '2.4 MB' }
    ],

    counselling: {
      summary: 'Cadre and service allocation conducted by DoPT based on final UPSC CSE Merit Rank and preference.',
      steps: ['Clear Prelims cut-off', 'Fill DAF-I and appear for Mains Written', 'Clear Mains cut-off and fill DAF-II', 'Attend Personality Test at UPSC Dholpur House New Delhi', 'Service Allocation by DoPT']
    },

    topColleges: {
      government: [
        { name: 'Lal Bahadur Shastri National Academy of Administration (LBSNAA)', location: 'Mussoorie, Uttarakhand', approxFee: 'Govt Officer Training', officialWebsite: 'https://lbsnaa.gov.in', summary: 'Premier apex training institute for IAS civil servants.' }
      ],
      private: [],
      national: []
    },

    careerOpportunities: [
      { title: 'Indian Administrative Service (IAS)', course: 'Direct UPSC Merit Cadre', roles: ['Sub-Collector / RDO', 'District Collector / Magistrate', 'Departmental Secretary'], description: 'Top administrative executive service managing governance, development, and district administration.' },
      { title: 'Indian Police Service (IPS)', course: 'Direct UPSC Merit Cadre', roles: ['Assistant Superintendent of Police (ASP)', 'Superintendent of Police (SP)', 'DGP'], description: 'Law enforcement leadership across state police forces and central paramilitary agencies.' }
    ],

    officialResources: [
      { label: 'Official UPSC Portal', type: 'Website', url: 'https://upsc.gov.in' },
      { label: 'UPSC Official CSE Notification PDF', type: 'Brochure', url: 'https://upsc.gov.in' }
    ],

    faqs: [
      { question: '1. What is UPSC CSE?', answer: 'UPSC Civil Services Examination (CSE) is the nationwide competitive exam conducted by Union Public Service Commission for recruiting IAS, IPS, IFS, IRS, and central Group A officers.' },
      { question: '2. What is the educational qualification for UPSC CSE?', answer: 'Candidates must hold a Bachelor’s degree in any discipline from a recognized university.' },
      { question: '3. What is the age limit for UPSC CSE?', answer: 'General category candidates must be between 21 and 32 years old as of August 1 of the exam year. Age relaxation applies for OBC (35 yrs) and SC/ST (37 yrs).' },
      { question: '4. How many attempts are allowed in UPSC CSE?', answer: 'General category: 6 attempts. OBC: 9 attempts. SC/ST: Unlimited attempts until upper age limit.' },
      { question: '5. What are the three stages of UPSC CSE?', answer: 'The exam consists of 1) Preliminary Examination (Objective), 2) Main Examination (Descriptive Written), and 3) Personality Test / Interview.' },
      { question: '6. Is CSAT Paper II qualifying in nature?', answer: 'Yes, CSAT Paper II requires a minimum qualifying mark of 33% (66 marks out of 200). CSAT marks are not added to the Prelims cutoff merit.' },
      { question: '7. Can I write UPSC Mains in Malayalam?', answer: 'Yes! Candidates can write all Mains descriptive papers in Malayalam (except language papers) and choose Malayalam Literature as an optional subject.' },
      { question: '8. What is DAF in UPSC exam?', answer: 'Detailed Application Form (DAF) is the comprehensive form filled by candidates after qualifying Prelims to provide academic credentials, cadre, and service preferences.' },
      { question: '9. Where does IAS training take place?', answer: 'Selected IAS officer trainees undergo foundational and professional training at LBSNAA, Mussoorie.' },
      { question: '10. What is the negative marking in UPSC Prelims?', answer: 'In GS Paper I, 1/3rd (0.66 marks) is deducted for each incorrect answer. In CSAT Paper II, 0.83 marks are deducted.' },
      { question: '11. Can final year college students write UPSC Prelims?', answer: 'Yes, final year undergraduate students awaiting results can apply for Prelims, provided they produce degree proof before filling DAF-I.' },
      { question: '12. Where can I find official UPSC notifications?', answer: 'All official notifications, timetable notices, and results are published on upsc.gov.in.' }
    ]
  },

  {
    id: 'cuet-ug',
    shortCode: 'CUET',
    name: 'CUET UG (Common University Entrance Test)',
    category: 'Higher Education',
    shortSummary: 'Single window central entrance test conducted by NTA for admission to undergraduate courses in 45+ Central Universities and top institutions across India.',
    conductingBody: 'National Testing Agency (NTA)',
    officialWebsite: 'https://cuetug.nta.online',
    latestStatusBadge: 'CUET UG Phase 2 Spot Admissions Active',
    examFrequency: 'Annual (May)',
    examLevel: 'National Level University Admission',
    examMode: 'Hybrid (CBT & Pen-Paper Mode)',
    duration: 'Varies by domain subject combinations',
    language: '13 Languages including English, Malayalam, Hindi',

    overview: {
      whatIsIt: 'CUET UG is the single entrance exam for admission to UG degree programs in Delhi University (DU), JNU, BHU, Central University of Kerala (CUK), and leading central institutes.',
      whoShouldApply: 'Plus Two / Class 12 students aiming for BA, B.Sc, B.Com, BCA, and Integrated MA/M.Sc degrees in top universities.',
      whoConductsIt: 'NTA conducts the test. Universities handle admissions based on CUET percentile scores.',
      whyImportant: 'Eliminates board mark cutoff disparities and provides equal opportunity across all Indian educational boards.'
    },

    quickFacts: {
      authority: 'National Testing Agency (NTA)',
      level: 'Central & State University Admissions',
      eligibility: 'Pass in 10+2 / Higher Secondary',
      mode: 'Hybrid (CBT / OMR)',
      duration: '45 to 60 Minutes per Subject Test',
      languages: 'English, Malayalam, Hindi + 10 regional',
      frequency: 'Once a Year (May)',
      website: 'https://cuetug.nta.online',
      subjects: 'Languages, Domain Subjects, General Test'
    },

    importantDates: [
      { stage: 'Registration', event: 'CUET UG Online Application Window', date: 'February – March 2026', status: 'Completed', detail: 'NTA online application submission.' },
      { stage: 'Exam Date', event: 'CUET UG Examination', date: 'May 15–31, 2026', status: 'Completed', detail: 'Subject-wise hybrid testing.' },
      { stage: 'Result', event: 'NTA CUET Scorecard & Percentile', date: 'June 2026', status: 'Published', detail: 'Subject-wise percentile scorecards.' },
      { stage: 'Counselling', event: 'Central University of Kerala Spot Admissions', date: 'August 2026', status: 'Active', detail: 'University-wise online counseling portal registration.' }
    ],

    eligibility: {
      qualification: 'Pass in Class 12 / Higher Secondary examination from any recognized board.',
      minMarks: '50% marks in 12th (45% for SC/ST).',
      ageLimit: 'No age limit imposed by NTA.',
      nationality: 'Indian Citizens, NRIs, OCIs.'
    },

    examPattern: {
      subjects: [
        { name: 'Section IA & IB (Languages)', questions: '50 Qs (40 to attempt)', marks: '200 Marks' },
        { name: 'Section II (Domain Specific Subjects)', questions: '50 Qs (40 to attempt)', marks: '200 Marks' },
        { name: 'Section III (General Test)', questions: '60 Qs (50 to attempt)', marks: '250 Marks' }
      ],
      totalQuestions: 'Varies by subject selection',
      totalMarks: '200 Marks per subject / 250 for General Test',
      negativeMarking: '+5 for correct answer, -1 for wrong answer',
      duration: '45 mins (Domain) / 60 mins (Math, Chem, General Test)'
    },

    syllabus: [
      { subject: 'Domain Subjects', topics: 'NCERT Class 12 Syllabus for Physics, Chemistry, Mathematics, Biology, Accountancy, Economics, History, Political Science.', pdfUrl: 'https://cuetug.nta.online' },
      { subject: 'General Test', topics: 'General Knowledge, Current Affairs, General Mental Ability, Numerical Ability, Logical & Analytical Reasoning.', pdfUrl: 'https://cuetug.nta.online' }
    ],

    previousPapers: [
      { year: '2025', paperTitle: 'CUET UG 2025 Official Domain Question Papers', paperLink: 'https://cuetug.nta.online', answerKeyLink: 'https://cuetug.nta.online', officialSource: 'NTA Archive', fileSize: '3.1 MB' }
    ],

    counselling: {
      summary: 'Admissions are managed independently by participating Central & State Universities using CUET NTA scorecards.',
      steps: ['Download NTA CUET Scorecard', 'Register on university admission portals (DU CSAS, Central Uni Kerala)', 'Fill course-college preference', 'View university rank list and accept seat']
    },

    topColleges: {
      government: [
        { name: 'Central University of Kerala (CUK)', location: 'Kasaragod, Kerala', approxFee: '₹8,000 / yr', officialWebsite: 'https://cukerala.ac.in', summary: 'Premier Central University in Kerala offering integrated BA/B.Sc/MA programs via CUET.' },
        { name: 'University of Delhi (DU)', location: 'New Delhi', approxFee: '₹12,000 / yr', officialWebsite: 'https://du.ac.in', summary: 'India’s top central university (St. Stephen’s, SRCC, Hindu College) admitting via CUET.' }
      ],
      private: [],
      national: []
    },

    careerOpportunities: [
      { title: 'Integrated BA / B.Sc Honors Degrees', course: '3 to 4 Years (FYUGP)', roles: ['Research Assistant', 'Policy Analyst', 'Content Strategist'], description: 'Multi-disciplinary honors degree for civil services preparation and global postgraduate studies.' }
    ],

    officialResources: [
      { label: 'Official CUET UG NTA Portal', type: 'Website', url: 'https://cuetug.nta.online' },
      { label: 'Central University of Kerala Admission Portal', type: 'Portal', url: 'https://cukerala.ac.in' }
    ],

    faqs: [
      { question: '1. What is CUET UG?', answer: 'CUET UG (Common University Entrance Test) is a single national entrance test conducted by NTA for admission to undergraduate programs across all Central Universities in India.' },
      { question: '2. Is CUET UG compulsory for Central University of Kerala (CUK)?', answer: 'Yes, admissions to all undergraduate and integrated programs at Central University of Kerala are strictly based on CUET UG scores.' },
      { question: '3. Can I write CUET UG in Malayalam?', answer: 'Yes, CUET UG offers language options in 13 regional languages including Malayalam.' },
      { question: '4. What is the syllabus for CUET UG domain subjects?', answer: 'The syllabus for domain-specific subjects is strictly based on NCERT Class 12 textbooks.' },
      { question: '5. Is there negative marking in CUET UG?', answer: 'Yes, each correct answer awards +5 marks, while an incorrect response incurs -1 mark.' },
      { question: '6. How many subjects can a candidate choose in CUET UG?', answer: 'Candidates can choose up to 6 test papers combining language papers, domain subjects, and the General Test.' },
      { question: '7. Does NTA conduct centralized counselling for CUET?', answer: 'No, NTA only conducts the exam and releases scorecards. Each university conducts its own counselling registration based on CUET scores.' },
      { question: '8. Is Class 12 board mark considered in CUET ranking?', answer: 'Board marks act as a basic eligibility criteria (usually 50%), but final seat allocation is based solely on CUET NTA scores.' },
      { question: '9. What is the General Test in CUET?', answer: 'The General Test evaluates GK, current affairs, general mental ability, numerical ability, and logical reasoning for multi-disciplinary courses.' },
      { question: '10. Where can I find official CUET UG mock tests?', answer: 'Official practice papers and syllabus PDFs are available on cuetug.nta.online.' }
    ]
  },

  {
    id: 'cat-iim',
    shortCode: 'CAT',
    name: 'CAT (Common Admission Test for IIMs)',
    category: 'Higher Education',
    shortSummary: 'India’s premier national management entrance examination conducted by IIMs for admission to MBA / PGP programs across 21 IIMs and top B-schools.',
    conductingBody: 'Indian Institutes of Management (IIM Kozhikode / Rotational IIM)',
    officialWebsite: 'https://iimcat.ac.in',
    latestStatusBadge: 'CAT 2026 Official Registration Notice Out',
    examFrequency: 'Annual (November)',
    examLevel: 'National Level Management Entrance',
    examMode: 'Computer Based Test (CBT)',
    duration: '2 Hours (120 Minutes)',
    language: 'English',

    overview: {
      whatIsIt: 'CAT is the gateway exam for admission to Postgraduate Programs in Management (MBA/PGP) in all 21 Indian Institutes of Management (including IIM Kozhikode).',
      whoShouldApply: 'Graduates in any discipline (or final year students) aiming for leadership careers in business management, finance, consulting, and marketing.',
      whoConductsIt: 'Conducted annually by one of the premier IIMs on a rotational basis.',
      whyImportant: 'Securing top CAT percentile opens doors to IIM Kozhikode, IIM Ahmedabad, IIM Bangalore, and high-paying corporate management roles.'
    },

    quickFacts: {
      authority: 'Indian Institutes of Management (IIMs)',
      level: 'National MBA Entrance',
      eligibility: 'Bachelor’s Degree with at least 50% marks (45% for SC/ST/PwD)',
      mode: 'Computer Based Test (CBT)',
      duration: '2 Hours (40 Mins per section)',
      languages: 'English',
      frequency: 'Once a Year (Last Sunday of November)',
      website: 'https://iimcat.ac.in',
      subjects: 'VARC, DILR, QA'
    },

    importantDates: [
      { stage: 'Registration', event: 'CAT 2026 Online Registration Window', date: 'August – September 2026', status: 'Upcoming', detail: 'Official candidate portal registration on iimcat.ac.in.' },
      { stage: 'Admit Card', event: 'CAT Admit Card Download', date: 'October 2026', status: 'Upcoming', detail: 'Slot and test center allotment.' },
      { stage: 'Exam Date', event: 'CAT Computer Based Test', date: 'November 29, 2026', status: 'Upcoming', detail: 'National CBT exam across 3 shifts.' },
      { stage: 'Result', event: 'CAT Percentile Scorecard Release', date: 'January 2027', status: 'Upcoming', detail: 'Official scorecard publication for IIM shortlisting.' }
    ],

    eligibility: {
      qualification: 'Bachelor’s Degree in any discipline from a recognized University or equivalent qualification.',
      minMarks: 'At least 50% aggregate marks (45% for SC, ST, and PwD candidates).',
      ageLimit: 'No age limit for CAT exam.',
      nationality: 'Indian Nationals and Foreign / NRI candidates.'
    },

    examPattern: {
      subjects: [
        { name: 'Verbal Ability & Reading Comprehension (VARC)', questions: '24 Qs', marks: '72 Marks' },
        { name: 'Data Interpretation & Logical Reasoning (DILR)', questions: '20 Qs', marks: '60 Marks' },
        { name: 'Quantitative Ability (QA)', questions: '22 Qs', marks: '66 Marks' }
      ],
      totalQuestions: '66 Questions',
      totalMarks: '198 Marks',
      negativeMarking: '+3 for correct response, -1 for wrong response in MCQs (No negative marking for non-MCQ TITA questions)',
      duration: '2 Hours (40 Minutes sectional time limit per section)'
    },

    syllabus: [
      { subject: 'VARC', topics: 'Reading Comprehension passages, Para Jumbles, Para Summary, Odd Sentence Out, Verbal Reasoning.', pdfUrl: 'https://iimcat.ac.in' },
      { subject: 'DILR', topics: 'Bar Charts, Pie Charts, Tables, Caselets, Arrangements, Seating Charts, Games & Tournaments, Venn Diagrams.', pdfUrl: 'https://iimcat.ac.in' },
      { subject: 'QA', topics: 'Arithmetic (Percentage, Profit Loss, Time Speed Distance), Algebra, Geometry, Number Systems, Modern Mathematics.', pdfUrl: 'https://iimcat.ac.in' }
    ],

    previousPapers: [
      { year: '2025', paperTitle: 'CAT 2025 Solved Shift Question Papers & Answer Key', paperLink: 'https://iimcat.ac.in', answerKeyLink: 'https://iimcat.ac.in', officialSource: 'IIM Public Archive', fileSize: '3.6 MB' }
    ],

    counselling: {
      summary: 'Each IIM independently releases shortlists based on CAT percentile, Class 10/12/Graduation marks, and conducts Analytical Writing Test (AWT) & Personal Interview (PI).',
      steps: ['Register for CAT and select preferred IIM programs.', 'Appear for CBT test and obtain NTA score.', 'Receive WAT-PI interview calls from shortlisting IIMs (like IIM Kozhikode).', 'Attend WAT-PI round and receive final admission offer letter.']
    },

    topColleges: {
      government: [
        { name: 'Indian Institute of Management Kozhikode (IIMK)', location: 'Kozhikode, Kerala', approxFee: '₹20,50,000 Total', officialWebsite: 'https://iimk.ac.in', summary: 'Premier NIRF Top 3 IIM situated in Kerala offering flagship PGP MBA program.' }
      ],
      private: [],
      national: [
        { name: 'IIM Ahmedabad', location: 'Ahmedabad, Gujarat', approxFee: '₹25,00,000 Total', officialWebsite: 'https://iima.ac.in', summary: 'India’s premier management school.' }
      ]
    },

    careerOpportunities: [
      { title: 'Master of Business Administration (MBA / PGP)', course: '2 Years Full-Time', roles: ['Management Consultant', 'Investment Banker', 'Product Manager', 'Marketing Director'], description: 'Premier post-graduate management qualification leading to executive leadership careers with high salary packages.' }
    ],

    officialResources: [
      { label: 'Official CAT IIM Portal', type: 'Website', url: 'https://iimcat.ac.in' },
      { label: 'IIM Kozhikode Official Portal', type: 'Website', url: 'https://iimk.ac.in' }
    ],

    faqs: [
      { question: '1. What is CAT and who conducts it?', answer: 'CAT (Common Admission Test) is the national management entrance test conducted by the Indian Institutes of Management (IIMs) for admission to post-graduate management programs (MBA/PGP).' },
      { question: '2. What CAT percentile is required for IIM Kozhikode?', answer: 'For general category candidates, receiving a WAT-PI interview call from IIM Kozhikode typically requires a overall CAT percentile above 97–98+ along with strong academic records.' },
      { question: '3. Is there sectional time limit in CAT exam?', answer: 'Yes, the CAT exam has a strict 40-minute sectional time limit for each of the 3 sections (VARC, DILR, QA). Candidates cannot switch between sections.' },
      { question: '4. What is the eligibility criterion for CAT?', answer: 'Candidates must hold a Bachelor’s degree with at least 50% marks (45% for SC/ST/PwD). Final year undergraduate students are also eligible.' },
      { question: '5. Are non-MCQ questions penalized in CAT?', answer: 'No, Type-In-The-Answer (TITA) non-MCQ questions do not carry negative marking.' },
      { question: '6. Where can I register for CAT 2026?', answer: 'Online registration is conducted exclusively on iimcat.ac.in starting August 2026.' }
    ]
  }
];

export const COMPETITIVE_EXAMS = EXAMS_HUB_DATA;


export const CAREER_ROADMAPS = [
  {
    id: 'btech-cs',
    title: 'B.Tech Computer Science & IT',
    stream: 'Engineering',
    duration: '4 Years (8 Semesters)',
    eligibility: 'KEAM / JEE Main score + 45% aggregate in 10+2 (PCM)',
    entranceExams: ['KEAM', 'JEE Main', 'CUSAT CAT'],
    govtColleges: ['College of Engineering Trivandrum (CET)', 'GEC Thrissur', 'TKM College of Engg Kollam', 'GEC Barton Hill', 'GEC Kozhikode'],
    privateColleges: ['Rajagiri School of Engineering (RSET)', 'FISAT Angamaly', 'SCMS School of Engineering'],
    feeRange: 'Govt: ₹8,500 – ₹12,000 / yr | Self-Financing: ₹65,000 – ₹95,000 / yr',
    careerOpportunities: ['Software Development Engineer', 'Cloud Architect', 'Cybersecurity Specialist', 'Data Engineer'],
    higherStudies: ['M.Tech via GATE', 'MS in USA/Germany', 'MBA via CAT'],
    expectedSalary: '₹4.5 LPA – ₹24 LPA (Campus Placements)',
    officialLinks: [{ label: 'KTU Syllabus Scheme', url: 'https://ktu.edu.in' }, { label: 'CEE Kerala Allotment', url: 'https://cee.kerala.gov.in' }]
  },
  {
    id: 'mbbs',
    title: 'MBBS (Bachelor of Medicine & Bachelor of Surgery)',
    stream: 'Medical',
    duration: '5.5 Years (4.5 Yrs Academic + 1 Yr Internship)',
    eligibility: 'NEET UG Qualified + 50% in 10+2 PCB',
    entranceExams: ['NEET UG'],
    govtColleges: ['Govt Medical College Trivandrum', 'Govt Medical College Calicut', 'Govt Medical College Kottayam', 'Govt Medical College Ernakulam'],
    privateColleges: ['Amrita Institute of Medical Sciences', 'Jubilee Mission Thrissur', 'Pushpagiri Medical College'],
    feeRange: 'Govt: ₹25,000 / yr | Merit Private: ₹7,000,000 (Total Course Package)',
    careerOpportunities: ['Junior Resident Doctor', 'Medical Officer (Kerala Health Services)', 'Civil Surgeon'],
    higherStudies: ['MD / MS via NEET PG', 'DNB', 'Super Specialization (DM / M.Ch)'],
    expectedSalary: '₹60,000 – ₹1,80,000 / month',
    officialLinks: [{ label: 'CEE Kerala Medical Allotment', url: 'https://cee.kerala.gov.in' }, { label: 'NMC Regulations', url: 'https://nmc.org.in' }]
  },
  {
    id: 'psc-ldc',
    title: 'Kerala PSC Government Administrative Officer',
    stream: 'Government Job',
    duration: 'Direct Recruitment via Competitive Exam',
    eligibility: '10th Pass (LDC) / Any Degree (Degree Level / KAS)',
    entranceExams: ['Kerala PSC LDC', 'Kerala PSC Degree Level Prelims & Mains', 'KAS'],
    govtColleges: ['Direct Selection via PSC List across 14 Districts'],
    privateColleges: ['N/A (State Govt Service)'],
    feeRange: 'No Exam Fee for Kerala One-Time Registration Portal',
    careerOpportunities: ['Lower Division Clerk (LDC)', 'Sub Inspector of Police', 'Secretariat Assistant', 'Village Officer'],
    higherStudies: ['Departmental Exams for Promotion to Gazetted Rank'],
    expectedSalary: '₹26,500 – ₹85,000 / month + Govt DA & HRA',
    officialLinks: [{ label: 'Kerala PSC One-Time Registration', url: 'https://thulasi.psc.kerala.gov.in' }]
  },
  {
    id: 'bca',
    title: 'BCA (Bachelor of Computer Applications)',
    stream: 'Arts & Science',
    duration: '3 to 4 Years (FYUGP Scheme)',
    eligibility: 'Pass in 10+2 with Mathematics/Computer Science',
    entranceExams: ['CUET UG', 'University Merit List (Calicut, MG, Kerala)'],
    govtColleges: ['Govt Arts & Science College Calicut', 'University College Trivandrum', 'Govt College Kottayam'],
    privateColleges: ['St. Albert’s College Ernakulam', 'Farook College Calicut', 'SACRED Heart Thevara'],
    feeRange: 'Govt: ₹3,000 / yr | Self-Financing: ₹35,000 – ₹55,000 / yr',
    careerOpportunities: ['Full Stack Developer', 'System Administrator', 'QA Analyst', 'Web Developer'],
    higherStudies: ['MCA', 'M.Sc Data Science', 'MBA'],
    expectedSalary: '₹3.2 LPA – ₹7.5 LPA',
    officialLinks: [{ label: 'Calicut University Portal', url: 'https://uoc.ac.in' }]
  }
];

export const SCHOLARSHIPS = [
  {
    id: 'dce-suvarna',
    title: 'Suvarna Jubilee Merit Scholarship (DCE Kerala)',
    offeredBy: 'Department of Higher Education, Govt. of Kerala',
    category: 'State Govt Merit',
    amount: '₹10,000 / year',
    eligibility: 'BPL / Low Income First Year UG / PG Students with >50% marks',
    officialPortal: 'https://dcescholarship.kerala.gov.in',
    deadline: '20 August 2026',
    verified: true,
    documentsRequired: ['Village Officer Income Certificate', 'SSLC & Plus Two Marksheets', 'Bank Passbook linked with Aadhaar']
  },
  {
    id: 'kshec-merit',
    title: 'KSHEC Higher Education Scholarship',
    offeredBy: 'Kerala State Higher Education Council',
    category: 'State Council Aid',
    amount: '₹12,000 – ₹60,000 (Multi-year tier)',
    eligibility: 'First year UG Arts & Science students (SC/ST 45%, OBC 50%, Gen 60%)',
    officialPortal: 'http://kshec.kerala.gov.in',
    deadline: '28 August 2026',
    verified: true,
    documentsRequired: ['HSE Marksheet', 'Institution Principal Bonafide Certificate', 'Community Certificate (if applicable)']
  },
  {
    id: 'prathibha-kscste',
    title: 'Prathibha Scholarship Scheme (KSCSTE)',
    offeredBy: 'Kerala State Council for Science, Technology & Environment',
    category: 'Science & Research',
    amount: '₹60,000 Total for B.Sc + M.Sc degree',
    eligibility: 'Higher Secondary (>90% marks) pursuing B.Sc Basic Sciences in Kerala',
    officialPortal: 'http://kscste.kerala.gov.in',
    deadline: '05 September 2026',
    verified: true,
    documentsRequired: ['Plus Two Marksheet', 'HOD Endorsement', 'Aadhaar Card']
  },
  {
    id: 'moma-minority',
    title: 'DCE Post-Matric Minority Scholarship (MOMA)',
    offeredBy: 'Minority Welfare Department, Govt. of Kerala',
    category: 'Minority Welfare',
    amount: '₹6,000 – ₹10,000 / year',
    eligibility: 'Muslim, Christian, Buddhist, Jain, Sikh students with >50% marks',
    officialPortal: 'https://minoritywelfare.kerala.gov.in',
    deadline: '25 August 2026',
    verified: true,
    documentsRequired: ['Self-Declaration Minority Certificate', 'Annual Income Certificate', 'College ID']
  }
];

export const COLLEGES_DIRECTORY = [
  {
    id: 'cet',
    name: 'College of Engineering Trivandrum (CET)',
    type: 'Government Engineering College',
    established: 1939,
    location: 'Sreekaryam, Thiruvananthapuram',
    affiliatedTo: 'APJ Abdul Kalam Technological University (KTU)',
    coursesOffered: ['B.Tech CS', 'B.Tech ECE', 'B.Tech Civil', 'B.Tech Mech', 'B.Arch', 'M.Tech', 'MCA'],
    nirfRank: 'Tier-1 Kerala Govt Engg',
    hostelFacility: 'Available (Govt Subsidy)',
    officialWebsite: 'https://cet.ac.in'
  },
  {
    id: 'gec-thrissur',
    name: 'Government Engineering College Thrissur (GECT)',
    type: 'Government Engineering College',
    established: 1957,
    location: 'Ramavarmapuram, Thrissur',
    affiliatedTo: 'APJ Abdul Kalam Technological University (KTU)',
    coursesOffered: ['B.Tech CS', 'B.Tech ECE', 'B.Tech Chemical', 'B.Tech EEE', 'M.Tech'],
    nirfRank: 'Top 3 Kerala State Engg',
    hostelFacility: 'Available',
    officialWebsite: 'https://gectcr.ac.in'
  },
  {
    id: 'med-trivandrum',
    name: 'Government Medical College Thiruvananthapuram',
    type: 'Government Medical College',
    established: 1951,
    location: 'Medical College P.O., Trivandrum',
    affiliatedTo: 'Kerala University of Health Sciences (KUHS)',
    coursesOffered: ['MBBS (250 Seats)', 'B.Sc Nursing', 'MD/MS', 'DM/M.Ch'],
    nirfRank: 'Premier Medical Hub',
    hostelFacility: 'Available',
    officialWebsite: 'https://tmc.kerala.gov.in'
  },
  {
    id: 'univ-coll-tvm',
    name: 'University College Thiruvananthapuram',
    type: 'Government Arts & Science College',
    established: 1866,
    location: 'Palayam, Thiruvananthapuram',
    affiliatedTo: 'University of Kerala',
    coursesOffered: ['BA English', 'BA History', 'B.Sc Physics', 'B.Sc Math', 'M.A', 'M.Sc'],
    nirfRank: 'A++ NAAC Grade Heritage College',
    hostelFacility: 'Available',
    officialWebsite: 'https://universitycollege.ac.in'
  }
];

export const DOWNLOADS_ARCHIVE = [
  {
    id: 'dl-1',
    title: 'KTU B.Tech S4 Data Structures & Algorithms Solved Previous Question Papers (2020 – 2025)',
    category: 'Question Papers',
    institution: 'KTU',
    fileType: 'PDF Document',
    fileSize: '4.2 MB',
    verifiedSource: 'KTU Exam Archive'
  },
  {
    id: 'dl-2',
    title: 'Calicut University 4-Year B.Sc Computer Science FYUGP Detailed Course Syllabus 2024 Scheme',
    category: 'Syllabus',
    institution: 'Calicut University',
    fileType: 'PDF Document',
    fileSize: '2.8 MB',
    verifiedSource: 'UOC Academic Council'
  },
  {
    id: 'dl-3',
    title: 'Kerala PSC LDC 2026 Official OMR Exam Admission Ticket & Instructions PDF',
    category: 'Hall Tickets',
    institution: 'Kerala PSC',
    fileType: 'PDF Notice',
    fileSize: '1.1 MB',
    verifiedSource: 'Kerala PSC Thulasi'
  },
  {
    id: 'dl-4',
    title: 'KEAM 2026 Engineering Seat Matrix & Last Rank Details PDF (Phase 1 & Phase 2)',
    category: 'Circulars',
    institution: 'CEE Kerala',
    fileType: 'PDF Document',
    fileSize: '3.5 MB',
    verifiedSource: 'CEE Kerala Portal'
  }
];
