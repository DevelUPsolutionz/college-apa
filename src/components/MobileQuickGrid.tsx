import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  Home,
  Info,
  Phone,
  Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface MobileQuickGridProps {
  onNavigate: (target: string) => void;
}

interface QuickTile {
  label: string;
  sublabel: string;
  target: string;
  icon: LucideIcon;
  iconGradient: string;
  glow: string;
}

const quickTiles: QuickTile[] = [
  {
    label: 'Home',
    sublabel: 'Welcome & Overview',
    target: 'home',
    icon: Home,
    iconGradient: 'from-[#2D8CFF] to-[#0E54EB]',
    glow: 'shadow-blue-500/35',
  },
  {
    label: 'About Us',
    sublabel: 'The Team & Mission',
    target: 'about',
    icon: Info,
    iconGradient: 'from-[#5B4BFF] to-[#3B30D9]',
    glow: 'shadow-indigo-500/35',
  },
  {
    label: 'Courses',
    sublabel: '9 Academic Streams',
    target: 'categories',
    icon: BookOpen,
    iconGradient: 'from-[#14C8C0] to-[#05968D]',
    glow: 'shadow-teal-500/35',
  },
  {
    label: 'Top Colleges',
    sublabel: '1300+ Colleges',
    target: 'zones',
    icon: Trophy,
    iconGradient: 'from-[#FCD34D] to-[#F59E0B]',
    glow: 'shadow-amber-500/40',
  },
  {
    label: 'Scholarship',
    sublabel: 'Govt & Merit Aid',
    target: 'scholarships',
    icon: Award,
    iconGradient: 'from-[#2DD36F] to-[#12A14B]',
    glow: 'shadow-emerald-500/35',
  },
  {
    label: 'Contact',
    sublabel: 'Call & WhatsApp',
    target: 'contact',
    icon: Phone,
    iconGradient: 'from-[#FF3D9A] to-[#E11D74]',
    glow: 'shadow-pink-500/35',
  },
];

export function MobileQuickGrid({ onNavigate }: MobileQuickGridProps) {
  return (
    <section
      aria-label="Mobile Quick Navigation"
      className="md:hidden relative overflow-hidden min-h-[calc(100svh-104px)] flex flex-col justify-between bg-white text-[#0F2239]"
    >
      {/* Top Anna University Main Building Backdrop fading smoothly into clean white */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[54%]">
        <img
          src="/anna-university-hero.webp"
          alt="Anna University Main Building Campus"
          className="h-full w-full object-cover object-[58%_32%] opacity-60"
        />
        {/* Soft top-to-bottom white veil so header text stays crisp and image fades seamlessly into white */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/75 via-white/35 to-white"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/90 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Bottom Smiling Indian Graduates Backdrop softly veiled into white above the ribbon wave */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[48%]">
        <img
          src="/about-graduation.webp"
          alt="Happy Indian college graduates"
          className="h-full w-full object-cover object-top opacity-45"
        />
        {/* Smooth top-down fade into pure white so both images blend softly */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-white via-white/55 to-white/75"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white via-white/90 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-1 flex-col justify-between px-4 pt-6 pb-2">
        {/* Top Catchy Header with Script Underline + Sparkle Rays */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <div className="relative inline-block">
            <span
              style={{ fontFamily: '"Dancing Script", cursive' }}
              className="block text-[2rem] font-bold tracking-tight text-[#0E3F9E] leading-none drop-shadow-[0_1px_4px_rgba(255,255,255,0.85)]"
            >
              Shape Your Bright Future
            </span>
            {/* Golden Tapered Underline Swoosh */}
            <svg
              viewBox="0 0 280 18"
              className="mx-auto mt-0.5 h-3 w-[94%]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 13 C75 3, 200 2, 276 7 C200 8, 76 10, 6 16 Z"
                fill="#FBBF24"
              />
            </svg>
            {/* 3 Small Golden Sparkle Rays on Right */}
            <svg
              viewBox="0 0 26 28"
              className="absolute -right-6 -top-0.5 h-6 w-6 text-[#FBBF24]"
              fill="none"
              aria-hidden="true"
            >
              <path d="M5 6 L12 2" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M7 14 L21 13" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              <path d="M6 22 L15 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          <h2 className="font-display mt-2 text-[1.4rem] font-black tracking-tight text-[#0F2239] drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
            Explore College APA
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-600">
            Tap any option below to jump straight in
          </p>
        </motion.div>

        {/* Centered 2×3 Soft White Luminous Cards */}
        <div className="my-4 grid flex-1 grid-cols-2 content-center gap-3.5">
          {quickTiles.map((tile, index) => {
            const Icon = tile.icon;
            return (
              <motion.button
                key={tile.target}
                type="button"
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, delay: 0.05 + index * 0.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(tile.target)}
                className="group relative flex flex-col items-center justify-center rounded-[1.35rem] border border-blue-100/90 bg-gradient-to-b from-white to-[#F4F8FF] px-3 py-4 text-center shadow-[0_10px_24px_-12px_rgba(29,78,216,0.2)] transition-all active:border-[#1D4ED8] active:shadow-md"
              >
                {/* Pale-Blue Circular Arrow Pill at Top-Right */}
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-50 text-[#2563EB] transition-transform group-active:translate-x-0.5"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>

                {/* Vivid Gradient Rounded-Square Icon Tile */}
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${tile.iconGradient} text-white shadow-lg ${tile.glow}`}
                >
                  <Icon className="h-6 w-6" />
                </span>

                <span className="font-display mt-2.5 block text-sm font-extrabold leading-tight text-[#0F2239]">
                  {tile.label}
                </span>
                <span className="mt-0.5 block text-[10px] font-medium leading-tight text-slate-500">
                  {tile.sublabel}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom Scroll Hint */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="relative z-20 mx-auto mb-3 inline-flex flex-col items-center gap-0.5 text-[11px] font-bold text-[#0F2239]/85 active:text-[#1D4ED8]"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="h-4 w-4 text-[#1D4ED8] animate-bounce" />
        </button>
      </div>

      {/* Bottom Flowing Royal-Blue + Golden-Yellow Ribbon Wave (matches Hero top gradient seamlessly) */}
      <div
        className="pointer-events-none relative -mt-8 -mb-px w-full overflow-hidden leading-none z-10"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 400 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-14"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="mobileHeroWaveGrad" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#041852" />
              <stop offset="50%" stopColor="#0A42B5" />
              <stop offset="100%" stopColor="#1D6BF3" />
            </linearGradient>
          </defs>
          {/* Warm Golden Accent Wave */}
          <path
            d="M0,10 C110,48 210,72 340,36 C370,28 388,22 400,20 L400,74 L0,74 Z"
            fill="#FBBF24"
          />
          {/* Vivid Royal-Blue Foreground Wave matched pixel-for-pixel to HeroSection top */}
          <path
            d="M0,26 C115,62 240,68 400,34 L400,74 L0,74 Z"
            fill="url(#mobileHeroWaveGrad)"
          />
        </svg>
      </div>
    </section>
  );
}
