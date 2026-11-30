import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Compass,
  Cpu,
  HeartPulse,
  Scale,
  Sprout,
  Wrench,
} from 'lucide-react';
import type { College, CollegeType } from '../types/admissions';

interface TopCategoriesSectionProps {
  colleges: College[];
  onSelectCategory: (category: CollegeType) => void;
  onOpenTneaDirectory: () => void;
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
    image: '/colleges/fallback-engineering.webp',
  },
  {
    type: 'Paramedical & Nursing',
    label: 'Paramedical & Nursing',
    subtitle: 'Allied Health, B.Sc Nursing, B.Pharm, Pharm.D, BPT',
    icon: HeartPulse,
    accentBg: 'bg-rose-50',
    accentText: 'text-rose-700',
    image: '/colleges/fallback-paramedical-nursing.webp',
  },
  {
    type: 'Agriculture',
    label: 'Agriculture Colleges',
    subtitle: 'B.Sc. (Hons.) Agriculture • TNAU & ICAR Aligned',
    icon: Sprout,
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    image: '/colleges/fallback-agriculture.webp',
  },
  {
    type: 'Law',
    label: 'Law Colleges',
    subtitle: 'BA LLB, BBA LLB, B.Com LLB • BCI Approved',
    icon: Scale,
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-700',
    image: '/colleges/fallback-law.webp',
  },
  {
    type: 'Architecture',
    label: 'Architecture Colleges',
    subtitle: 'B.Arch (5 Years) • COA & NATA Recognized',
    icon: Building2,
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    image: '/colleges/fallback-architecture.webp',
  },
  {
    type: 'Arts & Science',
    label: 'Arts & Science Colleges',
    subtitle: 'B.Sc AI/CS, BCA, Cyber Security, B.Com, BBA',
    icon: BookOpen,
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-700',
    image: '/colleges/fallback-arts-science.webp',
  },
  {
    type: 'Diploma',
    label: 'Diploma & Polytechnic',
    subtitle: 'DOTE 3-Year Diploma & Lateral Entry Programmes',
    icon: Wrench,
    accentBg: 'bg-orange-50',
    accentText: 'text-orange-700',
    image: '/colleges/fallback-engineering.webp',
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
];

export function TopCategoriesSection({
  colleges,
  onSelectCategory,
  onOpenTneaDirectory,
}: TopCategoriesSectionProps) {
  return (
    <section
      id="categories"
      className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-slate-200 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-bold tracking-wider text-[#1D4ED8] uppercase">
              <Compass className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>All 8 Academic Streams</span>
            </div>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-[#0F2239] sm:text-4xl lg:text-5xl">
              Top Colleges in Tamil Nadu by Stream
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-slate-600 sm:text-lg">
              Choose your preferred degree stream to browse accredited colleges, fee structures, and admission eligibility.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenTneaDirectory}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#0F2239]/15 bg-white px-5 py-3 text-sm font-bold text-[#0F2239] shadow-xs transition-all hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
          >
            <span>Browse 426 TNEA Master Directory</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 8-Card Grid */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categoryCards.map((cat) => {
            const Icon = cat.icon;
            const count = colleges.filter((c) => c.type === cat.type).length;

            return (
              <button
                key={cat.type}
                type="button"
                onClick={() => onSelectCategory(cat.type)}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1D4ED8] hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2239]/75 via-[#0F2239]/20 to-transparent" />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-[#0F2239] shadow-xs">
                    {count} {count === 1 ? 'Institution' : 'Institutions'}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${cat.accentBg} ${cat.accentText}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0F2239] group-hover:text-[#1D4ED8] transition-colors">
                      {cat.label}
                    </h3>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600 flex-1">
                    {cat.subtitle}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-[#1D4ED8]">
                    <span>Explore Colleges</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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
