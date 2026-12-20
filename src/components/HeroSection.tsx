import { motion } from 'framer-motion';
import { ShieldCheck, Users, Zap } from 'lucide-react';

interface HeroSectionProps {
  totalColleges: number;
  totalCourses: number;
  onExploreZones: () => void;
  onTalkToExpert: () => void;
}

export function HeroSection(_props: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-r from-[#041852] via-[#0A42B5] to-[#1D6BF3] text-white min-h-[470px] lg:min-h-[545px] flex items-center"
    >
      {/* Right-side Students & Campus Backdrop: Bright, vivid, crisp */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/hero-banner-students.webp"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallback) {
              img.dataset.fallback = '1';
              img.src = '/about-graduation.webp';
            }
          }}
          alt="Smiling Indian college students on university campus"
          className="hidden md:block absolute inset-0 h-full w-full object-cover object-[78%_18%] brightness-[1.07] contrast-[1.05] saturate-[1.15]"
        />
        {/* Deep royal-to-electric blue gradient strictly on the left side so students stay bright */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#041852] via-[#0A42B5]/92 md:via-[#08349A]/72 via-[42%] to-[#1D6BF3] md:to-transparent md:to-[67%]"
          aria-hidden="true"
        />
        {/* Electric blue radial glow behind the center transition */}
        <div
          className="hidden md:block absolute left-[42%] top-[8%] h-[420px] w-[420px] rounded-full bg-[#1D7BFF]/35 blur-3xl"
          aria-hidden="true"
        />
        {/* Subtle bottom vignette only on the left for badge contrast */}
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#03154A]/45 via-transparent to-transparent md:w-[55%]"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Glowing Blue Halo Arc behind the students */}
      <div
        className="pointer-events-none hidden md:block absolute left-[50%] lg:left-[52%] top-[12%] z-10 h-[360px] w-[360px] lg:h-[430px] lg:w-[430px] rounded-full border-[2.5px] border-sky-200/75 shadow-[0_0_24px_rgba(125,211,252,0.55)]"
        style={{ clipPath: 'inset(0 52% 0 0)' }}
        aria-hidden="true"
      />

      {/* Subtle decorative glowing arcs & concentric lines on bottom-left */}
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 z-10 h-72 w-72 rounded-full border-2 border-sky-400/25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 z-10 h-52 w-52 rounded-full border border-sky-300/20"
        aria-hidden="true"
      />

      {/* White Paper Airplane (Rocket) + Curved Flight Trail */}
      <motion.div
        initial={{ opacity: 0, x: -12, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25 }}
        className="pointer-events-none block absolute right-2 top-5 scale-[0.78] origin-top-right md:right-auto md:left-[45%] lg:left-[47%] md:top-[10%] lg:top-[11%] md:scale-100 z-20"
        aria-hidden="true"
      >
        <svg
          width="118"
          height="132"
          viewBox="0 0 118 132"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_4px_12px_rgba(255,255,255,0.35)]"
        >
          {/* Delicate curved dotted trail leading straight into the center V fold */}
          <path
            d="M12 124 C28 102, 48 84, 62 66 C70 55, 75 47, 79 41"
            stroke="white"
            strokeWidth="2"
            strokeOpacity="0.72"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
          {/* White folded paper airplane aligned to trail direction */}
          <g transform="translate(56, 8) rotate(-4)">
            <path
              d="M46 2 L2 24 L20 29 L46 2 Z"
              fill="#FFFFFF"
            />
            <path
              d="M46 2 L20 29 L24 44 L31 32 L46 2 Z"
              fill="#DBEAFE"
            />
            <path
              d="M46 2 L31 32 L42 38 L46 2 Z"
              fill="#FFFFFF"
            />
          </g>
        </svg>
      </motion.div>

      {/* Bottom-Right Floating Script Accent: Dark Navy in Upper-Right Sky */}
      <div
        className="pointer-events-none hidden md:block absolute right-6 lg:right-12 xl:right-16 top-7 lg:top-10 z-20 select-none"
        aria-hidden="true"
      >
        <div className="text-center -rotate-6">
          <span
            style={{ fontFamily: '"Dancing Script", cursive' }}
            className="block text-[1.7rem] lg:text-[2.15rem] font-bold tracking-tight text-[#0B1E44] drop-shadow-[0_1px_10px_rgba(255,255,255,0.65)] leading-[1.08]"
          >
            Step Closer
            <br />
            to Your Career...
          </span>
          <svg
            viewBox="0 0 180 18"
            className="mx-auto mt-1 h-3.5 w-36 lg:w-44"
            fill="none"
          >
            <path
              d="M4 13 C55 3, 125 2, 176 7 C124 6, 56 8, 6 16 Z"
              fill="#FBBF24"
            />
          </svg>
        </div>
      </div>

      {/* Bottom White Flowing Wave Transition */}
      <div
        className="pointer-events-none absolute -bottom-px left-0 w-full z-20 overflow-hidden leading-none select-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-10 sm:h-12 md:h-14"
          preserveAspectRatio="none"
        >
          <path
            d="M0,42 C260,112 520,16 820,72 C1080,120 1280,56 1440,86 L1440,122 L0,122 Z"
            fill="#1D6BF3"
            fillOpacity="0.4"
          />
          <path
            d="M0,78 C320,122 580,56 900,92 C1160,122 1320,82 1440,98 L1440,122 L0,122 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="relative z-20 mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-12 sm:pb-18 lg:px-8 lg:pt-14 lg:pb-20 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Script Tagline: White cursive with bold tapered golden brush swoosh */}
            <div className="inline-block">
              <span
                style={{ fontFamily: '"Dancing Script", cursive' }}
                className="block text-[2rem] sm:text-[2.4rem] lg:text-[2.65rem] font-bold tracking-normal text-white leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.2)]"
              >
                Your Dream. Our Guidance.
              </span>
              <svg
                viewBox="0 0 320 20"
                className="mt-1 h-3.5 w-full"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 15 C85 3, 215 2, 318 7 C215 8, 86 10, 4 18 Z"
                  fill="#FBBF24"
                />
              </svg>
            </div>

            {/* Bold Headline */}
            <h1 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl lg:text-[3.55rem] font-extrabold tracking-tight leading-[1.13] text-white">
              Find the Right College.
              <br />
              Build the Right{' '}
              <span className="relative inline-block text-[#FBBF24] font-black">
                Future.
                {/* Bold tapered curved golden brush stroke under "Future." */}
                <svg
                  viewBox="0 0 240 28"
                  className="absolute -bottom-3 -left-1 h-5 w-[108%]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 22 C65 4, 155 2, 237 11 C158 9, 68 12, 5 26 Z"
                    fill="#FBBF24"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-7 max-w-xl text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-blue-50/95">
              Explore 1300+ verified Engineering, Medical, Paramedical, Law, and
              Agriculture colleges across Tamil Nadu. Get expert guidance and
              secure your seat with confidence.
            </p>

            {/* 3 Feature Badges Row */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-5 max-w-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs border border-white/25 text-white shadow-xs">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm font-extrabold text-white leading-tight">
                    100% Free
                  </span>
                  <span className="block text-[11px] font-medium text-blue-100 leading-tight mt-0.5">
                    Admission Guidance
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs border border-white/25 text-white shadow-xs">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-sm font-extrabold text-white leading-tight">
                    Expert
                  </span>
                  <span className="block text-[11px] font-medium text-blue-100 leading-tight mt-0.5">
                    Counselling
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/20 backdrop-blur-xs border border-amber-300/35 text-[#FBBF24] shadow-xs">
                  <Zap className="h-5 w-5 fill-[#FBBF24]" />
                </div>
                <div>
                  <span className="block text-sm font-extrabold text-white leading-tight">
                    Fast &amp; Easy
                  </span>
                  <span className="block text-[11px] font-medium text-blue-100 leading-tight mt-0.5">
                    College Search
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
