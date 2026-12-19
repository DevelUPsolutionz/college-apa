import type { College, CollegeType, Course, ScholarshipItem, Zone } from '../types/admissions';
import collegeImages from './collegeImages.json';
import excelImported from './excelImported.json';

const collegeImageMap = collegeImages as Record<string, string>;

function getFallbackImageForType(type: CollegeType): string {
  if (type === 'Diploma') return '/colleges/fallback-engineering.webp';
  if (type === 'MBA & MCA') return '/colleges/fallback-deemed-private-university.webp';
  const slug = type.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return `/colleges/fallback-${slug}.webp`;
}

/**
 * Agency-configured Tamil Nadu discovery zones directly matching
 * the client's "Zonal Wise College" classification.
 */
export const tamilNaduZones: Zone[] = [
  {
    id: 'coimbatore',
    name: 'Coimbatore Zone',
    shortName: 'Coimbatore',
    tagline: 'Coimbatore, Tiruppur, Erode, Karur & Nilgiris',
    description:
      'Top-ranked engineering, medical, allied health, law, and university campuses across Coimbatore, Tiruppur, Erode, Karur, and Nilgiris.',
    districts: ['Coimbatore', 'Tiruppur', 'Erode', 'Karur', 'Nilgiris'],
    color: '#0284C7',
    highlightColor: '#38BDF8',
    labelPos: { x: 96, y: 226 },
    pinPos: { x: 112, y: 235 },
  },
  {
    id: 'chennai',
    name: 'Chennai Zone',
    shortName: 'Chennai',
    tagline: 'Chennai, Chengalpattu, Kancheepuram, Thiruvallur, Ranipet & Vellore',
    description:
      'Autonomous engineering colleges, deemed universities, paramedical, and law institutions across Chennai, Chengalpattu, Kancheepuram, Thiruvallur, Ranipet, and Vellore.',
    districts: [
      'Chennai',
      'Chengalpattu',
      'Kancheepuram',
      'Thiruvallur',
      'Ranipet',
      'Vellore',
    ],
    color: '#0D9488',
    highlightColor: '#14B8A6',
    labelPos: { x: 325, y: 78 },
    pinPos: { x: 298, y: 78 },
  },
  {
    id: 'trichy',
    name: 'Trichy Zone',
    shortName: 'Trichy',
    tagline: 'Trichy, Perambalur, Thanjavur, Tiruvarur, Nagapattinam, Mayiladuthurai & Pudukottai',
    description:
      'Premier engineering, medical, paramedical, and agricultural institutions across Trichy, Perambalur, Thanjavur, Tiruvarur, Nagapattinam, Mayiladuthurai, and Pudukottai.',
    districts: [
      'Trichy',
      'Perambalur',
      'Thanjavur',
      'Tiruvarur',
      'Nagapattinam',
      'Mayiladuthurai',
      'Pudukottai',
    ],
    color: '#0F766E',
    highlightColor: '#2DD4BF',
    labelPos: { x: 215, y: 256 },
    pinPos: { x: 215, y: 266 },
  },
  {
    id: 'salem-namakkal',
    name: 'Salem & Namakkal Zone',
    shortName: 'Salem & Namakkal',
    tagline: 'Salem, Namakkal, Dharmapuri & Krishnagiri',
    description:
      'Leading autonomous engineering, nursing, and agricultural colleges across Salem, Namakkal, Dharmapuri, and Krishnagiri.',
    districts: ['Salem', 'Namakkal', 'Dharmapuri', 'Krishnagiri'],
    color: '#2563EB',
    highlightColor: '#3B82F6',
    labelPos: { x: 162, y: 152 },
    pinPos: { x: 174, y: 162 },
  },
  {
    id: 'villupuram',
    name: 'Villupuram Zone',
    shortName: 'Villupuram',
    tagline: 'Villupuram, Kallakurichi, Cuddalore, Ariyalur, Thirupattur & Thiruvannamalai',
    description:
      'Accredited colleges across Villupuram, Kallakurichi, Cuddalore, Ariyalur, Thirupattur, and Thiruvannamalai districts.',
    districts: [
      'Villupuram',
      'Kallakurichi',
      'Cuddalore',
      'Ariyalur',
      'Thirupattur',
      'Thiruvannamalai',
    ],
    color: '#1D4ED8',
    highlightColor: '#60A5FA',
    labelPos: { x: 265, y: 165 },
    pinPos: { x: 252, y: 175 },
  },
  {
    id: 'madurai-tirunelveli',
    name: 'Madurai & Tirunelveli Zone',
    shortName: 'Madurai & Tirunelveli',
    tagline: 'Madurai, Dindigul, Theni, Sivaganga, Ramanathapuram, Virudhunagar, Tirunelveli, Tenkasi, Thoothukudi & Kanniyakumari',
    description:
      'Distinguished institutions across Madurai, Dindigul, Theni, Sivaganga, Ramanathapuram, Virudhunagar, Tirunelveli, Tenkasi, Thoothukudi, and Kanniyakumari.',
    districts: [
      'Madurai',
      'Dindigul',
      'Theni',
      'Sivaganga',
      'Ramanathapuram',
      'Virudhunagar',
      'Tirunelveli',
      'Tenkasi',
      'Thoothukudi',
      'Kanniyakumari',
    ],
    color: '#0369A1',
    highlightColor: '#0EA5E9',
    labelPos: { x: 145, y: 382 },
    pinPos: { x: 152, y: 374 },
  },
];

function getZoneIdForDistrict(district: string, location: string, fallbackZoneId: string): string {
  const hay = `${district} ${location}`.toLowerCase();

  // Coimbatore Zone
  if (/(coimbatore|tiruppur|erode|karur|nilgiris|ooty)/.test(hay)) return 'coimbatore';
  // Chennai Zone
  if (/(chennai|chengalpattu|kanchipuram|kancheepuram|tiruvallur|thiruvallur|ranipet|vellore)/.test(hay)) return 'chennai';
  // Salem & Namakkal Zone
  if (/(salem|namakkal|dharmapuri|krishnagiri|tiruchengode)/.test(hay)) return 'salem-namakkal';
  // Villupuram Zone
  if (/(villupuram|viluppuram|kallakurichi|cuddalore|ariyalur|tirupattur|thirupattur|tiruvannamalai|thiruvannamalai)/.test(hay)) return 'villupuram';
  // Trichy Zone
  if (/(trichy|tiruchirappalli|perambalur|thanjavur|kumbakonam|thiruvarur|tiruvarur|nagapattinam|mayiladuthurai|pudukkottai|pudukottai)/.test(hay)) return 'trichy';
  // Madurai & Tirunelveli Zone
  if (/(madurai|dindigul|theni|sivagang|ramanathapuram|virudhunagar|tirunelveli|tenkasi|thoothukudi|tuticorin|kanyakumari|kanniyakumari)/.test(hay)) return 'madurai-tirunelveli';

  // Fallback mapping for legacy IDs
  if (fallbackZoneId === 'namakkal-salem') return 'salem-namakkal';
  if (fallbackZoneId === 'thanjavur' || fallbackZoneId === 'thanjavur-nagapattinam' || fallbackZoneId === 'trichy-perambalur-ariyalur') return 'trichy';
  if (fallbackZoneId === 'other' || fallbackZoneId === 'other-districts') return 'madurai-tirunelveli';
  return fallbackZoneId;
}

function getInitials(name: string): string {
  const words = name
    .replace(/[^A-Za-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !['of', 'and', 'for', 'the', 'in'].includes(w.toLowerCase()));
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function buildCoursesForType(type: CollegeType, seedIndex: number): Course[] {
  const {
    engineeringCourses,
    artsCourses,
    alliedHealthCourses,
    nursingCourses,
    pharmacyCourses,
    physioCourses,
    lawCourses,
  } = excelImported.coursesCatalog;

  const tuitionOffset = (seedIndex % 5) * 3500;

  if (type === 'Engineering') {
    const picked = engineeringCourses.slice(0, 6);
    return picked.map((name, idx) => ({
      id: `eng-${seedIndex}-${idx}`,
      name,
      degree: 'B.E. / B.Tech',
      department: 'Engineering & Technology',
      durationYears: 4,
      durationLabel: '4 Years (8 Semesters)',
      eligibility: '10+2 with Physics, Chemistry & Mathematics (TNEA / Management)',
      feeStructure: {
        tuitionFees: { amount: 42500 + tuitionOffset + idx * 2500, period: 'per_semester', note: 'Academic tuition' },
        semesterFees: { amount: 6500, period: 'per_semester', note: 'Lab, library & exam fee' },
        admissionFees: { amount: 12000, period: 'one_time', note: 'Registration & caution deposit' },
        otherFees: { amount: 8500, period: 'per_year', label: 'Placement & Skill Training' },
        hostelFees: { amount: 72000, period: 'per_year', note: 'Optional residential + mess' },
      },
    }));
  }

  if (type === 'Deemed & Private University') {
    return [
      ...engineeringCourses.slice(0, 4).map((name, idx) => ({
        id: `deemed-eng-${seedIndex}-${idx}`,
        name,
        degree: 'B.Tech / B.E.',
        department: 'Engineering & Computing',
        durationYears: 4,
        durationLabel: '4 Years (8 Semesters)',
        eligibility: '10+2 PCM + University Entrance / Merit',
        feeStructure: {
          tuitionFees: { amount: 95000 + tuitionOffset + idx * 5000, period: 'per_semester' as const },
          semesterFees: { amount: 9500, period: 'per_semester' as const, note: 'Exam & digital lab' },
          admissionFees: { amount: 20000, period: 'one_time' as const },
          otherFees: { amount: 15000, period: 'per_year' as const, label: 'Global Immersion & Placement' },
          hostelFees: { amount: 98000, period: 'per_year' as const, note: 'AC / Non-AC options' },
        },
      })),
      ...artsCourses.slice(0, 3).map((name, idx) => ({
        id: `deemed-arts-${seedIndex}-${idx}`,
        name,
        degree: 'UG Honours (B.Sc / BBA / B.Com)',
        department: 'Arts, Science & Management',
        durationYears: 3,
        durationLabel: '3 Years (6 Semesters)',
        eligibility: '10+2 Any Stream / Relevant Subject',
        feeStructure: {
          tuitionFees: { amount: 48000 + idx * 3000, period: 'per_semester' as const },
          semesterFees: { amount: 5500, period: 'per_semester' as const },
          admissionFees: { amount: 10000, period: 'one_time' as const },
          otherFees: { amount: 8000, period: 'per_year' as const, label: 'Certification & Lab' },
          hostelFees: { amount: 88000, period: 'per_year' as const },
        },
      })),
    ];
  }

  if (type === 'Paramedical & Nursing') {
    return [
      ...alliedHealthCourses.slice(0, 4).map((name, idx) => ({
        id: `ahs-${seedIndex}-${idx}`,
        name,
        degree: 'B.Sc. Allied Health Science',
        department: 'Allied Health Science',
        durationYears: 4,
        durationLabel: '3 Years + 1 Year Internship',
        eligibility: '10+2 with Physics, Chemistry & Biology',
        feeStructure: {
          tuitionFees: { amount: 88000 + tuitionOffset, period: 'per_year' as const },
          semesterFees: { amount: 5500, period: 'per_semester' as const },
          admissionFees: { amount: 15000, period: 'one_time' as const },
          otherFees: { amount: 9500, period: 'per_year' as const, label: 'Clinical Posting & Uniform' },
          hostelFees: { amount: 76000, period: 'per_year' as const },
        },
      })),
      ...nursingCourses.slice(0, 2).map((name, idx) => ({
        id: `nurs-${seedIndex}-${idx}`,
        name,
        degree: 'Nursing Programme',
        department: 'School of Nursing',
        durationYears: 4,
        durationLabel: '4 Years',
        eligibility: '10+2 with PCB (Min. 45–50%)',
        feeStructure: {
          tuitionFees: { amount: 92000 + tuitionOffset, period: 'per_year' as const },
          semesterFees: { amount: 5000, period: 'per_semester' as const },
          admissionFees: { amount: 15000, period: 'one_time' as const },
          otherFees: { amount: 10000, period: 'per_year' as const, label: 'Hospital Training' },
          hostelFees: { amount: 78000, period: 'per_year' as const },
        },
      })),
      ...pharmacyCourses.slice(0, 2).map((name, idx) => ({
        id: `pharm-${seedIndex}-${idx}`,
        name,
        degree: 'Pharmacy',
        department: 'Pharmacy',
        durationYears: 4,
        durationLabel: '4 Years',
        eligibility: '10+2 PCM / PCB',
        feeStructure: {
          tuitionFees: { amount: 105000 + tuitionOffset, period: 'per_year' as const },
          semesterFees: { amount: 6000, period: 'per_semester' as const },
          admissionFees: { amount: 18000, period: 'one_time' as const },
          otherFees: { amount: 11000, period: 'per_year' as const, label: 'Pharma Lab Kit' },
          hostelFees: { amount: 78000, period: 'per_year' as const },
        },
      })),
      ...physioCourses.slice(0, 1).map((name, idx) => ({
        id: `physio-${seedIndex}-${idx}`,
        name,
        degree: 'BPT',
        department: 'Physiotherapy',
        durationYears: 4.5,
        durationLabel: '4.5 Years (incl. Internship)',
        eligibility: '10+2 PCB',
        feeStructure: {
          tuitionFees: { amount: 90000, period: 'per_year' as const },
          semesterFees: { amount: 5000, period: 'per_semester' as const },
          admissionFees: { amount: 15000, period: 'one_time' as const },
          otherFees: { amount: 9000, period: 'per_year' as const, label: 'Rehab Clinic Fee' },
          hostelFees: { amount: 76000, period: 'per_year' as const },
        },
      })),
    ];
  }

  if (type === 'Law') {
    return lawCourses.map((name, idx) => ({
      id: `law-${seedIndex}-${idx}`,
      name,
      degree: 'Integrated Law (5 Years)',
      department: 'School of Law',
      durationYears: 5,
      durationLabel: '5 Years (10 Semesters)',
      eligibility: '10+2 Any Stream (Min. 45%) + CLAT / University Merit',
      feeStructure: {
        tuitionFees: { amount: 65000 + tuitionOffset, period: 'per_semester' },
        semesterFees: { amount: 6000, period: 'per_semester', note: 'Moot court & library' },
        admissionFees: { amount: 15000, period: 'one_time' },
        otherFees: { amount: 10000, period: 'per_year', label: 'Bar Council & Legal Aid' },
        hostelFees: { amount: 84000, period: 'per_year' },
      },
    }));
  }

  if (type === 'Agriculture') {
    return [
      {
        id: `agri-${seedIndex}-0`,
        name: 'B.Sc. (Hons.) Agriculture',
        degree: 'Bachelor of Science (Agriculture)',
        department: 'Agricultural Sciences',
        durationYears: 4,
        durationLabel: '4 Years (8 Semesters)',
        eligibility: '10+2 PCB / Agriculture (TNAU / Merit)',
        feeStructure: {
          tuitionFees: { amount: 62000 + tuitionOffset, period: 'per_semester' },
          semesterFees: { amount: 6500, period: 'per_semester', note: 'Field farm & lab' },
          admissionFees: { amount: 15000, period: 'one_time' },
          otherFees: { amount: 11000, period: 'per_year', label: 'RAWE Field Programme' },
          hostelFees: { amount: 74000, period: 'per_year' },
        },
      },
    ];
  }

  if (type === 'Arts & Science') {
    return artsCourses.map((name, idx) => ({
      id: `arts-${seedIndex}-${idx}`,
      name,
      degree: name.startsWith('B.Com')
        ? 'B.Com / B.Com CA'
        : name.startsWith('BBA')
          ? 'BBA'
          : name === 'BCA'
            ? 'BCA'
            : 'B.Sc.',
      department: 'Arts, Science & Management',
      durationYears: 3,
      durationLabel: '3 Years (6 Semesters)',
      eligibility: '10+2 Any Stream / Relevant Subject',
      feeStructure: {
        tuitionFees: { amount: 32000 + tuitionOffset + idx * 1500, period: 'per_semester' },
        semesterFees: { amount: 4500, period: 'per_semester', note: 'Lab, library & university exam' },
        admissionFees: { amount: 8500, period: 'one_time' },
        otherFees: { amount: 6500, period: 'per_year', label: 'Skill & Placement Training' },
        hostelFees: { amount: 70000, period: 'per_year' },
      },
    }));
  }

  if (type === 'Diploma') {
    const diplomaStreams = [
      'Diploma in Computer Engineering (DCE)',
      'Diploma in Mechanical Engineering (DME)',
      'Diploma in Electrical & Electronics Engineering (DEEE)',
      'Diploma in Electronics & Communication Engineering (DECE)',
      'Diploma in Civil Engineering (DCE)',
      'Diploma in Automobile Engineering (DAE)',
    ];
    return diplomaStreams.map((name, idx) => ({
      id: `dip-${seedIndex}-${idx}`,
      name,
      degree: 'Diploma (DOTE)',
      department: 'Polytechnic & Technical Education',
      durationYears: 3,
      durationLabel: '3 Years (6 Semesters)',
      eligibility: '10th Pass (SSLC) or 12th Lateral Entry (2 Years)',
      feeStructure: {
        tuitionFees: { amount: 22000 + tuitionOffset, period: 'per_year' },
        semesterFees: { amount: 3500, period: 'per_semester', note: 'Workshop & DOTE exam' },
        admissionFees: { amount: 5000, period: 'one_time' },
        otherFees: { amount: 5000, period: 'per_year', label: 'Workshop Uniform & Tools' },
        hostelFees: { amount: 62000, period: 'per_year' },
      },
    }));
  }

  if (type === 'MBA & MCA') {
    const pgStreams = [
      'MBA — Master of Business Administration (Finance / HR / Marketing)',
      'MBA — Logistics & Supply Chain Management',
      'MBA — Business Analytics & Systems',
      'MCA — Master of Computer Applications (AI & Cloud)',
    ];
    return pgStreams.map((name, idx) => ({
      id: `pg-${seedIndex}-${idx}`,
      name,
      degree: name.startsWith('MCA') ? 'MCA (2 Years)' : 'MBA (2 Years)',
      department: name.startsWith('MCA') ? 'Computer Applications' : 'Management Studies',
      durationYears: 2,
      durationLabel: '2 Years (4 Semesters)',
      eligibility: 'Any Recognized Bachelor Degree (Min. 50%) + TANCET / MAT / CAT',
      feeStructure: {
        tuitionFees: { amount: 68000 + tuitionOffset + idx * 4000, period: 'per_semester' },
        semesterFees: { amount: 7500, period: 'per_semester', note: 'Case lab & placement cell' },
        admissionFees: { amount: 15000, period: 'one_time' },
        otherFees: { amount: 12000, period: 'per_year', label: 'Corporate Immersion & Certification' },
        hostelFees: { amount: 85000, period: 'per_year' },
      },
    }));
  }

  // Architecture
  return [
    {
      id: `arch-${seedIndex}-0`,
      name: 'B.Arch (Bachelor of Architecture)',
      degree: 'Bachelor of Architecture',
      department: 'Architecture & Design',
      durationYears: 5,
      durationLabel: '5 Years (10 Semesters)',
      eligibility: '10+2 PCM + NATA Valid Score',
      feeStructure: {
        tuitionFees: { amount: 75000 + tuitionOffset, period: 'per_semester' },
        semesterFees: { amount: 8000, period: 'per_semester', note: 'Design studio & CAD' },
        admissionFees: { amount: 18000, period: 'one_time' },
        otherFees: { amount: 12000, period: 'per_year', label: 'Model Making & Studio' },
        hostelFees: { amount: 86000, period: 'per_year' },
      },
    },
  ];
}

const accentPalette = ['#0B1F3A', '#0D9488', '#1D4ED8', '#0F766E', '#0369A1'];

const extraCategoryColleges = [
  // Arts & Science Colleges
  {
    name: 'Loyola College (Autonomous)',
    location: 'Nungambakkam, Chennai-600034',
    district: 'Chennai',
    zoneId: 'chennai',
    type: 'Arts & Science',
  },
  {
    name: 'PSG College of Arts & Science (Autonomous)',
    location: 'Civil Aerodrome Post, Coimbatore-641014',
    district: 'Coimbatore',
    zoneId: 'coimbatore',
    type: 'Arts & Science',
  },
  {
    name: 'Sri Krishna Arts and Science College (Autonomous)',
    location: 'Kuniamuthur, Coimbatore-641008',
    district: 'Coimbatore',
    zoneId: 'coimbatore',
    type: 'Arts & Science',
  },
  {
    name: "St. Joseph's College (Autonomous)",
    location: 'Chatram Bus Stand, Tiruchirappalli-620002',
    district: 'Tiruchirappalli',
    zoneId: 'trichy',
    type: 'Arts & Science',
  },
  {
    name: 'Kongu Arts and Science College (Autonomous)',
    location: 'Nanjanapuram, Erode-638107',
    district: 'Erode',
    zoneId: 'coimbatore',
    type: 'Arts & Science',
  },
  {
    name: 'AVVM Sri Pushpam College (Autonomous)',
    location: 'Poondi, Thanjavur-613503',
    district: 'Thanjavur',
    zoneId: 'trichy',
    type: 'Arts & Science',
  },
  // Diploma Colleges
  {
    name: 'PSG Polytechnic College (Autonomous)',
    location: 'Peelamedu, Coimbatore-641004',
    district: 'Coimbatore',
    zoneId: 'coimbatore',
    type: 'Diploma',
  },
  {
    name: 'Central Polytechnic College',
    location: 'Taramani, Chennai-600113',
    district: 'Chennai',
    zoneId: 'chennai',
    type: 'Diploma',
  },
  {
    name: 'Thiagarajar Polytechnic College (Autonomous)',
    location: 'Junction Main Road, Salem-636005',
    district: 'Salem',
    zoneId: 'salem-namakkal',
    type: 'Diploma',
  },
  {
    name: 'Seshasayee Institute of Technology (Autonomous)',
    location: 'Ariyamangalam, Tiruchirappalli-620010',
    district: 'Tiruchirappalli',
    zoneId: 'trichy',
    type: 'Diploma',
  },
  {
    name: 'Valivalam Desikar Polytechnic College',
    location: 'Palpannaicherry, Nagapattinam-611001',
    district: 'Nagapattinam',
    zoneId: 'trichy',
    type: 'Diploma',
  },
  // M.B.A & M.C.A Colleges
  {
    name: 'Loyola Institute of Business Administration (LIBA)',
    location: 'Nungambakkam, Chennai-600034',
    district: 'Chennai',
    zoneId: 'chennai',
    type: 'MBA & MCA',
  },
  {
    name: 'PSG Institute of Management',
    location: 'Peelamedu, Coimbatore-641004',
    district: 'Coimbatore',
    zoneId: 'coimbatore',
    type: 'MBA & MCA',
  },
  {
    name: 'Bharathidasan Institute of Management (BIM)',
    location: 'BHEL Campus, Tiruchirappalli-620014',
    district: 'Tiruchirappalli',
    zoneId: 'trichy',
    type: 'MBA & MCA',
  },
  {
    name: 'Thiagarajar School of Management (TSM)',
    location: 'Pamban Swamy Nagar, Thiruparankundram, Madurai-625005',
    district: 'Madurai',
    zoneId: 'madurai-tirunelveli',
    type: 'MBA & MCA',
  },
  {
    name: 'Sona School of Management',
    location: 'Junction Main Road, Salem-636005',
    district: 'Salem',
    zoneId: 'salem-namakkal',
    type: 'MBA & MCA',
  },
];

const rawColleges = [
  ...excelImported.zonalColleges,
  ...excelImported.deemedColleges,
  ...excelImported.paramedicalColleges,
  ...excelImported.lawAgriArchColleges,
  ...extraCategoryColleges,
];

const accreditationByType: Record<CollegeType, string> = {
  Engineering: 'Anna University Affiliated',
  'Deemed & Private University': 'UGC Recognized University',
  'Paramedical & Nursing': 'INC / PCI / TN Medical Univ.',
  Law: 'BCI Approved',
  Agriculture: 'TNAU / ICAR Aligned',
  Architecture: 'COA & NATA Approved',
  'Arts & Science': 'NAAC Accredited • State Univ.',
  Diploma: 'DOTE / AICTE Approved',
  'MBA & MCA': 'AICTE / TANCET Approved',
};

export const collegesData: College[] = rawColleges.map((item, idx) => {
  const type = item.type as CollegeType;
  const isAuto = item.name.toLowerCase().includes('autonomous');
  const code = 'code' in item && item.code ? String(item.code) : undefined;

  const id = `col-${idx}-${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32)}`;
  const fallbackImageUrl = getFallbackImageForType(type);

  return {
    id,
    tneaCode: code,
    name: item.name,
    shortName: item.name.split('(')[0].trim(),
    zoneId: getZoneIdForDistrict(item.district, item.location, item.zoneId),
    district: item.district,
    location: item.location,
    type,
    accreditation: isAuto
      ? type === 'Arts & Science'
        ? 'Autonomous • NAAC Accredited'
        : type === 'Diploma'
          ? 'Autonomous • DOTE / AICTE'
          : 'Autonomous • AICTE / Anna Univ.'
      : accreditationByType[type],
    shortDescription: `${item.name} in ${item.district} offering accredited ${type.toLowerCase()} programmes with College APA admission & scholarship guidance.`,
    highlights: [
      code ? `TNEA Code: ${code}` : `${type} Campus`,
      `${item.district} District`,
      'Scholarship Eligible',
    ],
    logoInitials: getInitials(item.name),
    accentHex: accentPalette[idx % accentPalette.length],
    imageUrl: collegeImageMap[id] || fallbackImageUrl,
    fallbackImageUrl,
    courses: buildCoursesForType(type, idx),
  };
});

export const scholarshipsData: ScholarshipItem[] = excelImported.scholarships;

export const aboutAgencyData = excelImported.about;

export const allEngineeringDirectory = excelImported.allEnggDirectory;

export const counsellingStreams = [
  'TNEA (Engineering Counselling)',
  'TNAU (Agriculture Counselling)',
  'TN Medical Selection',
  'B.Sc Nursing, B.Pharm, Pharm.D',
  'MBBS, BDS, BHMS, BSMS, BUMS, BAMS, BNYS',
];
