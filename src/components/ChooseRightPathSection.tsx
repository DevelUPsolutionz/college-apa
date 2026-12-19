import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Cpu,
  HeartPulse,
  Lightbulb,
  MessageCircle,
  Wrench,
} from 'lucide-react';
import { agencyConfig } from '../data/agencyConfig';
import type { CollegeType } from '../types/admissions';

interface ChooseRightPathSectionProps {
  onSelectCategory: (category: CollegeType) => void;
  onStartApplication: () => void;
}

interface StreamBlock {
  title: string;
  durationBadge?: string;
  eligibility?: string;
  targetCategory: CollegeType;
  courses: string[];
}

interface GroupTab {
  id: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  icon: typeof Cpu;
  accentBg: string;
  accentText: string;
  streams: StreamBlock[];
}

const groupTabs: GroupTab[] = [
  {
    id: 'pcm',
    label: '12th Maths / PCM (MPC)',
    shortLabel: '12th Maths (MPC)',
    subtitle: 'Physics, Chemistry & Mathematics — Engineering, Architecture, Defence & Tech Streams',
    icon: Cpu,
    accentBg: 'bg-blue-600',
    accentText: 'text-blue-700',
    streams: [
      {
        title: 'Engineering — B.E. / B.Tech',
        durationBadge: '4 Years',
        eligibility: 'Eligible: MPC • Entrance: TNEA / JEE / AIEEE / BITSAT / EAMCET',
        targetCategory: 'Engineering',
        courses: [
          'Computer Science & Engg (CSE)',
          'Artificial Intelligence & Data Science (AI & DS)',
          'AI & Machine Learning (AIML)',
          'CSE (Cyber Security)',
          'CSE with IoT (Internet of Things)',
          'CSBS (CS & Business Systems)',
          'Information Technology (IT)',
          'Electronics & Communication (ECE)',
          'Electrical & Electronics (EEE)',
          'Electronics & Instrumentation (EIE)',
          'Mechanical Engineering (Tamil & English)',
          'Mechanical & Automation',
          'Civil Engineering',
          'Mechatronics & Robotics',
          'Aeronautical & Aerospace Engg',
          'Automobile Engineering',
          'Bio-Medical & Bio-Technology',
          'Chemical & Petrochemical Engg',
          'Agricultural & Food Technology',
          'Marine & Petroleum Engineering',
          'Textile & Fashion Technology',
          'Medical Electronics & Nano Tech',
          'Geo-Informatics & Safety/Fire Engg',
          'Pharmaceutical Technology',
          'M.Tech CSE (5 Years Integrated)',
        ],
      },
      {
        title: 'Architecture & Design',
        durationBadge: '4–5 Years',
        eligibility: 'Eligible: MPC + NATA / JEE Paper 2',
        targetCategory: 'Architecture',
        courses: [
          'B.Arch (Bachelor of Architecture) — 4/5 Years',
          'M.Arch (Master of Architecture)',
        ],
      },
      {
        title: 'M.E. / M.Tech (Postgraduate)',
        durationBadge: '2 Years',
        eligibility: 'After B.E. / B.Tech (GATE / TANCET)',
        targetCategory: 'Engineering',
        courses: [
          'Engineering Design & CAD / CAM',
          'VLSI Design & Embedded Systems',
          'CSE, Applied Electronics & Communication',
          'Thermal, Power Electronics & Drives',
          'Structural, Construction Engg & Management',
          'Industrial Safety & Manufacturing Engg',
          'Bio-Medical, Aeronautical & Environmental',
        ],
      },
      {
        title: 'Defence (NDA — National Defence Academy)',
        durationBadge: 'UPSC NDA',
        eligibility: 'After 12th MPC / Equivalent',
        targetCategory: 'Engineering',
        courses: ['Indian Army', 'Indian Navy', 'Indian Air Force'],
      },
    ],
  },
  {
    id: 'pcb',
    label: '12th Biology / PCB (Bi.P.C)',
    shortLabel: '12th Biology (Bi.P.C)',
    subtitle: 'Biology, Physics & Chemistry — Medical, Allied Health, Nursing, Pharmacy, Physio & Agriculture',
    icon: HeartPulse,
    accentBg: 'bg-rose-600',
    accentText: 'text-rose-700',
    streams: [
      {
        title: 'Medical & AYUSH (NEET)',
        durationBadge: '4½–5½ Years',
        eligibility: 'Eligible: Bi.P.C • Entrance: NEET',
        targetCategory: 'Paramedical & Nursing',
        courses: [
          'MBBS (Allopathic — 4½+1 Yrs)',
          'MS (Abroad — 5½ Yrs)',
          'BDS (Dental — 4+1 Yrs) & MDS (3 Yrs)',
          'BHMS (Homeopathy)',
          'BAMS (Ayurveda)',
          'BSMS (Siddha)',
          'BUMS (Unani)',
          'BNYS (Naturopathy & Yoga)',
          'B.V.Sc (Veterinary Science)',
        ],
      },
      {
        title: 'B.Sc. Allied Health Science & Research',
        durationBadge: '4 Years',
        eligibility: 'Eligible: 12th Biology / PCB',
        targetCategory: 'Paramedical & Nursing',
        courses: [
          'Operation Theatre & Anaesthesia Tech (OTAT)',
          'Cardio Pulmonary Perfusion Care Tech (CPPCT)',
          'Cardiac Technology (CT)',
          'Dialysis Technology (DT)',
          'Physician Assistant (PA)',
          'Critical Care Technology (CCT)',
          'Accident & Emergency Care Tech (AECT)',
          'Radiography & Imaging Tech (RIT)',
          'Radiotherapy Technology (RT)',
          'Respiratory Therapy (RT)',
          'Medical Laboratory Technology (MLT)',
          'Optometry (OPTO)',
          'Clinical Nutrition (CN)',
          'Medical Record Science (MRS)',
          'Nuclear Medicine Technology (NMT)',
          'Neuro Electro Physiology (NEP)',
          'Audiology & Speech Language Pathology (ASLP)',
          'Prosthetics & Orthotics',
          'Fitness & Lifestyle Modifications (FLM)',
        ],
      },
      {
        title: 'Nursing, Pharmacy & Physiotherapy',
        durationBadge: '2–6 Years',
        eligibility: 'Eligible: 12th PCB / PCM (for Pharmacy)',
        targetCategory: 'Paramedical & Nursing',
        courses: [
          'B.Sc. Nursing (4 Yrs) & M.Sc. Nursing (2 Yrs)',
          'Post Basic B.Sc. Nursing (2 Yrs)',
          'GNM (3½ Yrs) & ANM (2 Yrs) • Diploma in Nursing (3 Yrs)',
          'Pharm.D (6 Yrs) & B.Pharm (4 Yrs)',
          'D.Pharm (2 Yrs) & M.Pharm (2 Yrs)',
          'BPT (Bachelor of Physiotherapy — 4 Yrs) & MPT (2 Yrs)',
          'BOT (Occupational Therapy — 4 Yrs) & MOT (2 Yrs)',
          'Paramedical Tech: ECG, X-Ray, Dialysis & OT Technician',
        ],
      },
      {
        title: 'Agriculture & Life Sciences (TNAU)',
        durationBadge: '4 Years',
        eligibility: 'Eligible: 12th PCB / Agriculture',
        targetCategory: 'Agriculture',
        courses: [
          'B.Sc. (Hons.) Agriculture',
          'B.Sc. (Hons.) Horticulture',
          'B.Sc. (Hons.) Forestry & Sericulture',
          'B.Sc. (Hons.) Food, Nutrition & Dietetics',
          'B.Tech. Agricultural Engineering',
          'B.Tech. Energy & Environmental Engg',
          'B.Tech. Bioinformatics & Agricultural IT',
          'B.S. Agribusiness Management',
        ],
      },
    ],
  },
  {
    id: 'commerce-arts',
    label: '12th Commerce / Arts / Any Group',
    shortLabel: 'Commerce / Arts / Law',
    subtitle: 'UG Degrees, Integrated Law, Dual-Degrees, Teaching, CA/CS/ICWA & Creative Careers',
    icon: BookOpen,
    accentBg: 'bg-emerald-600',
    accentText: 'text-emerald-700',
    streams: [
      {
        title: 'Arts, Science & Commerce Degrees',
        durationBadge: '3 Years',
        eligibility: 'Eligible: 12th Any Group / Commerce',
        targetCategory: 'Arts & Science',
        courses: [
          'B.Com (Regular, Computers / CA, Corporate Secretaryship, Bank Mgmt, Tex Processing)',
          'BBA / BBM / BMS / BAF / BFM (Management & Finance)',
          'BCA (Bachelor of Computer Applications)',
          'B.Sc. Computer Science, IT, AI & Cyber Security',
          'B.Sc. Forensic Science, Biotechnology & Microbiology',
          'B.Sc. Biochemistry, Chemistry, Physics & Mathematics',
          'B.Sc. Psychology & Hospital Administration',
          'B.Sc. Visual Communication, Food Tech & Nutrition/Dietetics',
          'B.Sc. Fashion Tech & Costume Designing, Hotel Mgmt & Catering',
          'B.A. English, Economics, B.Lit. Tamil, Journalism & Mass Comm',
        ],
      },
      {
        title: 'Law & Dual-Degree Programmes',
        durationBadge: '3–5 Years',
        eligibility: 'BCI Approved • 12th or Graduate Entry',
        targetCategory: 'Law',
        courses: [
          'B.A. LLB / B.B.A. LLB / B.Com LLB / B.B.M. LLB (5 Years)',
          'LL.B (Bachelor of Legislative Law — 3 Years after Degree)',
          'Dual-Degree Teaching: B.A. + B.Ed / B.Sc. + B.Ed',
        ],
      },
      {
        title: 'Professional Courses & Teaching',
        durationBadge: 'Career Track',
        eligibility: 'ICAI / ICSI / ICMAI & NCTE',
        targetCategory: 'Arts & Science',
        courses: [
          'CA (Chartered Accountant — ATC, IPCC, Articleship, Final)',
          'CS (Company Secretary) & ICWA / CMA',
          'Teaching: D.Ed / D.T.Ed, B.Ed, M.Ed, ECCED',
          'Physical Education: B.P.E.S, B.P.Ed, M.P.Ed',
        ],
      },
      {
        title: 'Creative, Hospitality & Other Streams',
        durationBadge: 'Specialized',
        eligibility: '12th Any Stream',
        targetCategory: 'Arts & Science',
        courses: [
          'Designing: Fashion, Interior & Jewellery Design',
          'Film Making: Direction, Screen Writing, Cinematography, Sound, Editing & Action',
          'Hotel Management, Event Management & Finance Management',
          'Foreign Languages, Journalism, Tourism, Home Science, Fire Safety & Rural Development',
        ],
      },
    ],
  },
  {
    id: 'diploma-pg',
    label: '10th Pass / Diploma / PG (MBA & MCA)',
    shortLabel: '10th / Diploma / MBA & MCA',
    subtitle: 'Polytechnic Diplomas, ITI Technical Trades & Postgraduate Management / Computing Degrees',
    icon: Wrench,
    accentBg: 'bg-violet-600',
    accentText: 'text-violet-700',
    streams: [
      {
        title: 'Diploma & Polytechnic Courses',
        durationBadge: '2–3 Years',
        eligibility: 'Eligible: 10th Pass (SSLC) or 12th Lateral Entry',
        targetCategory: 'Diploma',
        courses: [
          'Diploma in Civil, Mechanical, ECE, EEE & CSE',
          'Diploma in Automobile & Garments Engineering',
          'Diploma in Petrochemical & Chemical Engineering',
          'Diploma in Textile & Textile Processing',
          'Diploma in Architecture + Agriculture & D.Agriculture',
          'Diploma in Food Processing & Preservation',
          'Diploma in Safety & Fire Technology',
          'Diploma in Medical Laboratory Tech (DMLT) & X-Ray Tech',
          'Diploma in Sanitary Health Inspector — 2 Years (Gents Only)',
          'ITI Trades: Mechanical & Electrical',
        ],
      },
      {
        title: 'Postgraduate — Management & Computing',
        durationBadge: '2–5 Years',
        eligibility: 'Any Recognized Bachelor Degree (TANCET / MAT / CAT)',
        targetCategory: 'MBA & MCA',
        courses: [
          'MBA (Master of Business Administration — 2 Years)',
          'MCA (Master of Computer Applications — 2 Years)',
          'MBA Integrated (5 Years after 12th)',
        ],
      },
    ],
  },
];

export function ChooseRightPathSection({
  onSelectCategory,
  onStartApplication,
}: ChooseRightPathSectionProps) {
  const [activeTabId, setActiveTabId] = useState<string>(groupTabs[0].id);
  const activeTab = groupTabs.find((t) => t.id === activeTabId) ?? groupTabs[0];

  return (
    <section
      id="right-path"
      className="border-b border-slate-200 bg-white py-8 sm:py-10 lg:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-slate-200 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-800 uppercase">
              <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
              <span>What Next After 10th / 12th?</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F2239] sm:text-4xl lg:text-5xl">
              How to Choose the{' '}
              <span className="relative inline-block text-[#1D4ED8]">
                Right Path?
                <svg
                  viewBox="0 0 220 20"
                  className="absolute -bottom-2 left-0 h-3 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 15 C60 3, 155 2, 217 8 C155 7, 62 9, 5 18 Z"
                    fill="#FBBF24"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-slate-600 sm:text-lg">
              Select your 10th or 12th subject group below to explore every degree, diploma, entrance test, and career course open to you.
            </p>
          </div>

          <a
            href={`https://wa.me/${agencyConfig.whatsappNumber}?text=${encodeURIComponent(
              `Hello College APA,\nI would like personalized career & admission counselling for my ${activeTab.label} group.\n\nName: \nMobile Number: \n10th / 12th Group: ${activeTab.label}\nPreferred Course / Stream: `
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#20ba5a]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Get Counselling on WhatsApp</span>
          </a>
        </div>

        {/* Interactive Group Tabs */}
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {groupTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-[#0F2239] bg-[#0F2239] text-white shadow-md'
                    : 'border-slate-200 bg-[#F8FAFC] text-[#0F2239] hover:border-[#2563EB] hover:bg-white'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isActive ? 'bg-white/15 text-amber-300' : `${tab.accentBg} text-white`
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <span className="block font-display text-sm font-extrabold leading-snug">
                    {tab.shortLabel}
                  </span>
                  <span
                    className={`block text-[11px] font-medium mt-0.5 ${
                      isActive ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {tab.streams.length} Career Pathways
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Group Header Banner */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Compass className="h-5 w-5 shrink-0 text-[#1D4ED8]" />
            <div>
              <h3 className="font-display text-base font-extrabold text-[#0F2239]">
                {activeTab.label}
              </h3>
              <p className="text-xs text-slate-600">{activeTab.subtitle}</p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-white px-3 py-1 text-xs font-bold text-[#1D4ED8] shadow-xs sm:self-center">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Free Course &amp; Cutoff Guidance</span>
          </span>
        </div>

        {/* Stream Cards for Active Group */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {activeTab.streams.map((stream) => (
            <div
              key={stream.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAFBFD] p-5 sm:p-6 shadow-xs transition-all hover:border-[#2563EB] hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <h4 className="font-display text-lg font-extrabold text-[#0F2239]">
                    {stream.title}
                  </h4>
                  {stream.durationBadge && (
                    <span className="rounded-full bg-[#0F2239] px-3 py-1 text-[11px] font-bold text-white">
                      {stream.durationBadge}
                    </span>
                  )}
                </div>

                {stream.eligibility && (
                  <p className="mt-2.5 text-xs font-semibold text-[#1D4ED8]">
                    {stream.eligibility}
                  </p>
                )}

                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {stream.courses.map((course) => (
                    <li
                      key={course}
                      className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => onSelectCategory(stream.targetCategory)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                >
                  <span>Explore {stream.targetCategory} Colleges</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={onStartApplication}
                  className="rounded-lg bg-[#0F2239] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#1A365D] transition-colors"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
