import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  Cpu,
  GraduationCap,
  HeartPulse,
  Scale,
  Sprout,
  Wrench,
} from 'lucide-react';
import type { College, CollegeType } from '../types/admissions';

interface TopCategoriesSectionProps {
  colleges: College[];
  onSelectCategory: (category: CollegeType) => void;
  onOpenTneaDirectory?: () => void;
}

interface CategoryCardConfig {
  type: CollegeType;
  label: string;
  subtitle: string;
  icon: typeof Cpu;
  accentBg: string;
  accentText: string;
  image: string;
}

const categoryCards: CategoryCardConfig[] = [
  {
    type: 'Engineering',
    label: 'Engineering Colleges',
    subtitle: 'B.E. / B.Tech • AI, CSE, ECE, Mech, Civil & 30+ Branches',
    icon: Cpu,
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
    image: '/categories/engineering.webp',
  },
  {
    type: 'Paramedical & Nursing',
    label: 'Paramedical & Nursing',
    subtitle: 'Allied Health, B.Sc Nursing, B.Pharm, Pharm.D, BPT',
    icon: HeartPulse,
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    image: '/categories/paramedical.webp',
  },
  {
    type: 'Agriculture',
    label: 'Agriculture Colleges',
    subtitle: 'B.Sc. (Hons.) Agriculture • TNAU & ICAR Aligned',
    icon: Sprout,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    image: '/categories/agriculture.webp',
  },
  {
    type: 'Law',
    label: 'Law Colleges',
    subtitle: 'BA LLB, BBA LLB, B.Com LLB • BCI Approved',
    icon: Scale,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    image: '/categories/law.webp',
  },
  {
    type: 'Architecture',
    label: 'Architecture Colleges',
    subtitle: 'B.Arch (5 Years) • COA & NATA Recognized',
    icon: Building2,
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    image: '/categories/architecture.webp',
  },
  {
    type: 'Arts & Science',
    label: 'Arts & Science Colleges',
    subtitle: 'B.Sc AI/CS, BCA, Cyber Security, B.Com, BBA',
    icon: BookOpen,
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-700',
    image: '/categories/arts-science.webp',
  },
  {
    type: 'Diploma',
    label: 'Diploma & Polytechnic',
    subtitle: 'DOTE 3-Year Diploma & Lateral Entry Programmes',
    icon: Wrench,
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-700',
    image: '/categories/polytechnic.webp',
  },
  {
    type: 'MBA & MCA',
    label: 'M.B.A & M.C.A',
    subtitle: 'Postgraduate Management & Computer Applications',
    icon: Briefcase,
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-700',
    image: '/colleges/fallback-deemed-private-university.webp',
  },
  {
    type: 'Education',
    label: 'Education (B.Ed / M.Ed)',
    subtitle: 'B.Ed, M.Ed & D.El.Ed • NCTE / TNTEU Approved',
    icon: GraduationCap,
    accentBg: 'bg-fuchsia-50',
    accentText: 'text-fuchsia-700',
    image: '/colleges/fallback-arts-science.webp',
  },
];

export function TopCategoriesSection({
  onSelectCategory,
}: TopCategoriesSectionProps) {
  return (
    <section
      id="categories"
      className="border-b border-slate-200 bg-[#F8FAFC] py-8 sm:py-10 lg:py-11"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-slate-200 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1D4ED8] uppercase">
              <Compass className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>All 9 Academic Streams</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F2239] sm:text-4xl lg:text-5xl">
              Courses offered by{' '}
              <span className="relative inline-block text-[#1D4ED8]">
                Top Colleges
                <svg
                  viewBox="0 0 240 20"
                  className="absolute -bottom-2 left-0 h-3 w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 15 C65 3, 170 2, 237 8 C170 7, 68 9, 5 18 Z"
                    fill="#FBBF24"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-slate-600 sm:text-lg">
              Choose your preferred degree stream to browse accredited colleges, fee structures, and admission eligibility.
            </p>
          </div>
        </div>

        {/* 3 Cards Per Row (Balanced 3×3 Compact Grid) */}
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoryCards.map((cat, index) => {
            const Icon = cat.icon;

            return (
              <button
                key={cat.type}
                type="button"
                onClick={() => onSelectCategory(cat.type)}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-lg"
              >
                <div className="relative aspect-[16/8.5] w-full overflow-hidden bg-slate-200">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    loading={index < 4 ? 'eager' : 'lazy'}
                    fetchPriority={index < 4 ? 'high' : 'auto'}
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2239]/25 via-transparent to-transparent" />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${cat.accentBg} ${cat.accentText}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm sm:text-[0.95rem] font-bold text-[#0F2239] group-hover:text-[#1D4ED8] transition-colors">
                      {cat.label}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 flex-1">
                    {cat.subtitle}
                  </p>

                  <div className="mt-3 flex items-center justify-end border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm shadow-blue-600/25 transition-all duration-200 group-hover:from-[#1E40AF] group-hover:to-[#1D4ED8] group-hover:shadow-md group-hover:shadow-blue-600/35">
                      <span>Explore Colleges</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
