import {
  Award,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Building2,
  FileCheck,
} from 'lucide-react';
import { agencyConfig } from '../data/agencyConfig';

interface AboutAgencySectionProps {
  onExploreZones?: () => void;
}

export function AboutAgencySection(_props: AboutAgencySectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white pt-4 pb-10 sm:pt-5 sm:pb-11 lg:pt-6 lg:pb-12"
    >
      {/* Subtle Ambient Corner Glows */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-blue-100/55 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-amber-100/45 blur-3xl" aria-hidden="true" />

      {/* Top-Right Decorative Floating Arcs & Royal-Navy Graduation Crest */}
      <div
        className="pointer-events-none hidden md:block absolute top-6 right-6 lg:top-8 lg:right-12 z-0 select-none"
        aria-hidden="true"
      >
        <div className="relative h-44 w-44 lg:h-52 lg:w-52">
          {/* Concentric Sky-Blue & Gold Rings (mirrored softly against bottom-left) */}
          <div className="absolute right-4 top-4 h-36 w-36 rounded-full border-2 border-blue-200/75" />
          <div className="absolute right-8 top-8 h-28 w-28 rounded-full bg-gradient-to-bl from-blue-50/95 via-sky-50/80 to-white shadow-xs" />
          <div className="absolute right-8 top-8 h-28 w-28 rounded-full border-2 border-dashed border-amber-400/65 animate-[spin_18s_linear_infinite]" />

          {/* Royal-Navy & Gold Floating Graduation Crest */}
          <div className="absolute right-14 top-14 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-amber-300/85 bg-gradient-to-br from-[#071D49] to-[#1D4ED8] text-amber-300 shadow-lg shadow-blue-900/20 rotate-6">
            <GraduationCap className="h-7 w-7" />
          </div>
          <span className="absolute right-11 top-12 h-3 w-3 rounded-full bg-amber-400 shadow-xs" />
          <span className="absolute right-32 top-32 h-2.5 w-2.5 rounded-full bg-[#2563EB]/80 shadow-xs" />
        </div>
      </div>

      {/* Bottom-Left Decorative Orbital Arc & Gold Crest Accent */}
      <div
        className="pointer-events-none hidden md:block absolute bottom-6 left-6 lg:bottom-10 lg:left-12 z-0 select-none"
        aria-hidden="true"
      >
        <div className="relative h-44 w-44 lg:h-52 lg:w-52">
          {/* Diagonal Dot Matrix */}
          <svg
            viewBox="0 0 120 120"
            className="absolute left-0 bottom-0 h-28 w-28 text-amber-500/30"
            fill="currentColor"
          >
            {[0, 20, 40, 60, 80, 100].map((x) =>
              [0, 20, 40, 60, 80, 100].map((y) => (
                <circle key={`${x}-${y}`} cx={x + 10} cy={y + 10} r="2.2" />
              ))
            )}
          </svg>

          {/* Concentric Gold & Blue Rings */}
          <div className="absolute left-6 bottom-6 h-32 w-32 rounded-full border-2 border-blue-200/70" />
          <div className="absolute left-10 bottom-10 h-24 w-24 rounded-full bg-gradient-to-tr from-amber-50/90 to-blue-50/80 shadow-sm backdrop-blur-xs" />
          <div className="absolute left-10 bottom-10 h-24 w-24 rounded-full border-2 border-dashed border-amber-400/65 animate-[spin_18s_linear_infinite] [animation-direction:reverse]" />

          {/* Floating Award Emblem */}
          <div className="absolute left-14 bottom-14 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-200/90 bg-white/95 shadow-lg shadow-amber-900/10 -rotate-6">
            <Award className="h-7 w-7 text-amber-500" />
          </div>
          <span className="absolute left-28 bottom-28 h-2.5 w-2.5 rounded-full bg-[#2563EB] shadow-xs" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center pb-4">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0F2239] sm:text-4xl lg:text-5xl">
            About <span className="text-[#2563EB]">Us</span>
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold tracking-wide text-[#2563EB]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
              <span>
                Dr. B. Ramesh, MBA, M.Com, M.Phil, Ph.D • Former Assistant Professor • Chief Counsellor
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
              <span>Govt. MSME Reg: {agencyConfig.udyamRegistration}</span>
            </div>
          </div>
        </div>

        {/* Narrative Content & Value Points */}
        <div className="mt-8 mx-auto max-w-5xl">
          <h3 className="font-display text-center text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-[#0F2239] leading-snug">
            Educational Information &amp; Guidance Centre —{' '}
            <span className="text-[#2563EB]">Your Success is Guaranteed</span>
          </h3>

          {/* Paragraph Text */}
          <div className="mt-5 space-y-3.5 text-base text-black sm:text-lg leading-relaxed text-center">
            <p>
              In the pursuit of realizing your future dreams, our Educational Information and Guidance Center stands as a powerful lighthouse. Here, we don&apos;t just provide information: we offer guidance with one hundred percent reliability, tailored to your individual educational qualifications, interests, and goals.
            </p>
            <p>
              We ensure paths for you to join quality educational institutions that enrich your future, not just in favorable times, but in every phase. Our primary mission is to secure spots for you in your desired higher education stream through transparent processes. We are fully committed to laying the groundwork for your success.
            </p>
          </div>

          {/* Feature Highlights Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:bg-slate-100/70">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                <Building2 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-[#0F2239]">
                  1300+ Colleges &amp; Deemed Varsities
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  Engineering, Medical, Agriculture, Law, Arts &amp; Paramedical coverage.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:bg-slate-100/70">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                <FileCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-[#0F2239]">
                  Our Scholarships
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  Assistance with PMSS, 7.5% reservation, Labour Welfare &amp; First Graduate benefits.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:bg-slate-100/70">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-[#0F2239]">
                  11+ Years of Experience
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  Over a decade of guiding students on the right career path with trusted admission counselling.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:bg-slate-100/70">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-[#0F2239]">
                  100% Reliable &amp; Transparent
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  Zero hidden charges with direct verification of all seat categories.
                </p>
              </div>
            </div>

            <div className="sm:col-span-2 flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition-colors hover:bg-slate-100/70">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-[#2563EB]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-sm font-bold text-[#0F2239]">
                  Our Partnered Locations
                </h4>
                <p className="mt-0.5 text-xs text-slate-600">
                  Main Office in Kumbakonam (Thanjavur DT) — serving Chennai, Coimbatore, Trichy, Salem, Namakkal, Nagapattinam, Madurai, Erode, Vellore, Tirunelveli &amp; all Tamil Nadu zones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
