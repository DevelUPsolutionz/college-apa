import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  Compass,
  GraduationCap,
  Landmark,
  MapPinned,
  Mountain,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { College, Zone } from '../types/admissions';

interface ZonesHomeViewProps {
  zones: Zone[];
  colleges: College[];
  onSelectZone: (zoneId: string) => void;
  onViewAllColleges: () => void;
}

const zoneMeta: Record<string, { icon: LucideIcon; tag: string }> = {
  coimbatore: { icon: Building2, tag: 'Western Hub' },
  chennai: { icon: Landmark, tag: 'Metro Capital' },
  trichy: { icon: GraduationCap, tag: 'Delta & Central' },
  'salem-namakkal': { icon: Mountain, tag: 'North-West Belt' },
  villupuram: { icon: MapPinned, tag: 'East-Central' },
  'madurai-tirunelveli': { icon: Award, tag: 'Southern Belt' },
};

export function ZonesHomeView({
  zones,
  onSelectZone,
  onViewAllColleges,
}: ZonesHomeViewProps) {
  return (
    <section
      id="zones"
      className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-[#FFFFFF] via-[#F6F9FF] to-[#EDF3FC] py-10 sm:py-11 lg:py-12"
    >
      {/* Ultra-clean soft ambient light (no grid lines) */}
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-96 w-[720px] -translate-x-1/2 rounded-full bg-blue-100/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-sky-100/70 blur-3xl"
        aria-hidden="true"
      />

      {/* Real Geographically Accurate Tamil Nadu Map Silhouette in Top-Right Background */}
      <div
        className="pointer-events-none hidden sm:block absolute right-6 top-2 lg:right-12 lg:top-1 z-0 select-none"
        aria-hidden="true"
      >
        <img
          src="/tamilnadu-map.webp"
          alt=""
          className="h-44 w-44 lg:h-56 lg:w-56 object-contain opacity-45"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-[#1D4ED8] uppercase">
              <Compass className="h-3.5 w-3.5 text-[#1D4ED8]" />
              <span>Step 1 — Select Your Zone</span>
            </div>

            <h2 className="font-display mt-3.5 text-3xl font-extrabold tracking-tight text-[#0F2239] sm:text-4xl lg:text-5xl">
              Top Colleges in{' '}
              <span className="relative inline-block text-[#1D4ED8]">
                Tamilnadu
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

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Pick a region to browse verified colleges across its districts with complete course and fee guidance.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllColleges}
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full bg-gradient-to-r from-[#071D49] to-[#1D4ED8] px-6 py-3 text-sm font-bold text-white shadow-md shadow-blue-900/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-[#0B2A66] hover:to-[#1E40AF] hover:shadow-lg md:self-auto"
          >
            <Building2 className="h-4 w-4 text-amber-300" />
            <span>View All Colleges</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* 6 Rich Royal-Navy Floating Cards on Clean Light Background */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {zones.map((zone, index) => {
            const meta = zoneMeta[zone.id] ?? {
              icon: GraduationCap,
              tag: 'Tamil Nadu',
            };
            const Icon = meta.icon;

            return (
              <motion.div
                key={zone.id}
                role="button"
                tabIndex={0}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onSelectZone(zone.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectZone(zone.id);
                  }
                }}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[1.75rem] border border-blue-900/30 bg-gradient-to-br from-[#071D49] via-[#0C2F70] to-[#082150] p-6 shadow-[0_16px_34px_-14px_rgba(7,29,73,0.42)] transition-all duration-300 hover:border-amber-400/80 hover:shadow-[0_24px_48px_-14px_rgba(7,29,73,0.58)] focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30 sm:p-7"
              >
                {/* Soft Top-Right Sapphire/Gold Bloom on Hover */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-sky-400/15 blur-2xl transition-all duration-500 group-hover:bg-amber-400/20"
                  aria-hidden="true"
                />
                {/* Crisp Top Rim Highlight */}
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/45 to-transparent transition-all duration-300 group-hover:via-amber-300/90"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Top Row: Icon Badge + Regional Micro-Label */}
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-300/30 bg-white/10 text-amber-300 shadow-inner shadow-white/10 transition-all duration-300 group-hover:border-amber-300/80 group-hover:bg-gradient-to-br group-hover:from-amber-400 group-hover:to-amber-500 group-hover:text-[#06183D] group-hover:shadow-md group-hover:shadow-amber-400/25">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="block text-[11px] font-bold tracking-[0.18em] text-amber-300 uppercase">
                        {meta.tag}
                      </span>
                    </div>
                  </div>

                  {/* Zone Heading */}
                  <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight text-white transition-colors duration-200 group-hover:text-amber-300 sm:text-[1.45rem]">
                    {zone.name}
                  </h3>

                  {/* Refined Gold Hairline Divider */}
                  <div
                    className="mt-3 h-0.5 w-12 rounded-full bg-gradient-to-r from-amber-400 to-sky-300/40 transition-all duration-300 group-hover:w-20 group-hover:from-amber-300 group-hover:to-amber-400/20"
                    aria-hidden="true"
                  />

                  {/* Clean District Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {zone.districts.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wide text-blue-50 transition-all duration-200 group-hover:border-white/25 group-hover:bg-white/15"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="relative z-10 mt-6 flex items-center justify-end border-t border-white/15 pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-bold text-white transition-all duration-250 group-hover:border-amber-400 group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-amber-500 group-hover:text-[#06183D] group-hover:shadow-md group-hover:shadow-amber-500/25">
                    <span>Explore Zone</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
