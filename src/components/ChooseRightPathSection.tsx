import { ArrowRight, CheckCircle2, Compass, GraduationCap, Lightbulb, Sparkles } from 'lucide-react';
import type { CollegeType } from '../types/admissions';

interface ChooseRightPathSectionProps {
  onSelectCategory: (category: CollegeType) => void;
  onStartApplication: () => void;
}

interface PathwayItem {
  groupTag: string;
  title: string;
  recommendedStreams: string;
  targetCategory: CollegeType;
  image: string;
  checklist: string[];
  badgeColor: string;
}

const pathways: PathwayItem[] = [
  {
    groupTag: '12th Maths / PCM Group',
    title: 'Engineering, AI & Architecture',
    recommendedStreams: 'B.E. / B.Tech (CSE, AI-DS, ECE, Mech) • B.Arch (NATA)',
    targetCategory: 'Engineering',
    image: '/colleges/fallback-engineering.webp',
    badgeColor: 'bg-blue-600 text-white',
    checklist: [
      'TNEA Counselling & Choice Filling Strategy',
      'Top Autonomous & Deemed Engineering Campuses',
      '7.5% Govt School Quota & First Graduate Aid',
    ],
  },
  {
    groupTag: '12th Biology / PCB Group',
    title: 'Paramedical, Nursing & Agriculture',
    recommendedStreams: 'Allied Health Sciences • B.Sc Nursing • B.Pharm • B.Sc Agriculture',
    targetCategory: 'Paramedical & Nursing',
    image: '/colleges/fallback-paramedical-nursing.webp',
    badgeColor: 'bg-rose-600 text-white',
    checklist: [
      'TN Medical Selection & TNAU Admission Support',
      'High-Demand Clinical & Hospital-Linked Courses',
      'Transparent Tuition & Hostel Fee Comparison',
    ],
  },
  {
    groupTag: '12th Commerce / Arts / Any Group',
    title: 'Arts, Science, Law & Management',
    recommendedStreams: 'B.Sc AI / CS • BCA • B.Com CA • BBA • BA/BBA/B.Com LLB',
    targetCategory: 'Arts & Science',
    image: '/colleges/fallback-arts-science.webp',
    badgeColor: 'bg-emerald-600 text-white',
    checklist: [
      'Industry-Ready IT, Finance & Logistics Degrees',
      '5-Year Integrated Law (BCI Approved) Admissions',
      'PMSS & Labour Welfare Scholarship Verification',
    ],
  },
  {
    groupTag: '10th Pass / Graduates',
    title: 'Diploma, Lateral Entry & MBA / MCA',
    recommendedStreams: '3-Year DOTE Polytechnic • MBA (Logistics / Finance) • MCA',
    targetCategory: 'MBA & MCA',
    image: '/colleges/fallback-deemed-private-university.webp',
    badgeColor: 'bg-violet-600 text-white',
    checklist: [
      'Direct Career-Skill Diploma after 10th / 12th',
      'TANCET / MAT MBA & MCA Seat Guidance',
      '100% Placement-Focused Institution Selection',
    ],
  },
];

export function ChooseRightPathSection({
  onSelectCategory,
  onStartApplication,
}: ChooseRightPathSectionProps) {
  return (
    <section
      id="right-path"
      className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-slate-200 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-800 uppercase">
              <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
              <span>Career Roadmap</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F2239] sm:text-4xl lg:text-5xl">
              How to Choose the Right Path?
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-slate-600 sm:text-lg">
              Match your 10th or 12th subject group, cutoff marks, and career ambitions with the right Tamil Nadu degree stream.
            </p>
          </div>

          <button
            type="button"
            onClick={onStartApplication}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F2239] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#1A365D]"
          >
            <GraduationCap className="h-4 w-4 text-amber-400" />
            <span>Get Personalized Counselling</span>
          </button>
        </div>

        {/* 4 Pathway Visual Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {pathways.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#FAFBFD] shadow-xs transition-all duration-300 hover:border-[#2563EB] hover:shadow-md sm:flex-row"
            >
              {/* Left Image */}
              <div className="relative h-48 w-full shrink-0 overflow-hidden bg-slate-200 sm:h-auto sm:w-48 lg:w-56">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2239]/80 via-transparent to-black/20" />
                <span
                  className={`absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold shadow-xs ${item.badgeColor}`}
                >
                  {item.groupTag}
                </span>
              </div>

              {/* Right Content */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] uppercase tracking-wider">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Recommended Stream</span>
                  </div>
                  <h3 className="font-display mt-1.5 text-xl font-bold text-[#0F2239]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-slate-500">
                    {item.recommendedStreams}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {item.checklist.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.targetCategory)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] hover:text-[#1E40AF] transition-colors"
                  >
                    <span>View {item.targetCategory} Colleges</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-400">
                    <Sparkles className="h-3 w-3 text-amber-500" />
                    Free Guidance
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
