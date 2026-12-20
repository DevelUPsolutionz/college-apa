import {
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { agencyConfig } from '../data/agencyConfig';

interface ContactFooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenLegal?: (tab: 'terms' | 'privacy') => void;
}

export function ContactFooter({ onNavigate, onOpenLegal }: ContactFooterProps) {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#0A1626] text-slate-300">
      {/* ========================================================
          EDURA SIGNATURE TOP WAVE / ORGANIC CURVE TRANSITION
          Smoothly bridges the white page above into the dark footer
          ======================================================== */}
      <div className="pointer-events-none relative -top-px w-full overflow-hidden leading-none z-10 bg-[#F8FAFC]">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="block w-full h-12 sm:h-16 md:h-20 text-[#0A1626]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C360,90 720,10 1080,75 C1260,100 1380,40 1440,20 L1440,100 L0,100 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Decorative background plus (+) and arrow (>>>) graphic elements from Edura */}
      <div
        className="pointer-events-none absolute top-28 left-6 z-0 hidden lg:block opacity-35 select-none"
        aria-hidden="true"
      >
        <span className="text-xl font-black text-[#2563EB] tracking-widest">+ + +</span>
      </div>
      <div
        className="pointer-events-none absolute bottom-16 right-10 z-0 hidden lg:block opacity-35 select-none"
        aria-hidden="true"
      >
        <span className="text-2xl font-black text-[#2563EB] tracking-widest">&gt;&gt;&gt;</span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ========================================================
            ROW 1: Edura 3-Column Top Contact Strip with Glowing Blue Circles
            ======================================================== */}
        <div className="grid gap-6 py-8 md:grid-cols-3">
          {/* 1. Phone */}
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A]/60 border border-[#2563EB]/40 text-[#60A5FA] shadow-lg shadow-blue-900/30">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">Call us any time:</p>
              <a
                href={`tel:${agencyConfig.phone.replace(/\s+/g, '')}`}
                className="font-display text-base sm:text-lg font-extrabold text-white hover:text-[#60A5FA] transition-colors"
              >
                {agencyConfig.phone}
              </a>
            </div>
          </div>

          {/* 2. Email */}
          <div className="flex items-center gap-4 border-t border-white/10 pt-6 md:border-t-0 md:border-l md:border-white/10 md:pl-8 md:pt-0">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A]/60 border border-[#2563EB]/40 text-[#60A5FA] shadow-lg shadow-blue-900/30">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">Email us 24/7 hours:</p>
              <a
                href={`mailto:${agencyConfig.email}`}
                className="font-display text-base sm:text-lg font-extrabold text-white hover:text-[#60A5FA] transition-colors truncate block max-w-[220px] sm:max-w-none"
              >
                {agencyConfig.email}
              </a>
            </div>
          </div>

          {/* 3. Location */}
          <div className="flex items-center gap-4 border-t border-white/10 pt-6 md:border-t-0 md:border-l md:border-white/10 md:pl-8 md:pt-0">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A]/60 border border-[#2563EB]/40 text-[#60A5FA] shadow-lg shadow-blue-900/30">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">Our central office:</p>
              <p className="font-display text-sm sm:text-base font-extrabold text-white leading-snug">
                No. 20, Kurinji Garden, Kumbakonam, Thanjavur (DT)
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================
            ROW 2: Edura 4-Column Main Footer Body inside Shining Grain Box
            ======================================================== */}
        <div className="relative my-6 overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.07] via-white/[0.02] to-transparent p-5 sm:p-8 lg:p-12 shadow-2xl shadow-blue-950/40 backdrop-blur-xs">
          {/* Light shining radial spotlight */}
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-48 w-4/5 rounded-full bg-gradient-to-b from-[#38BDF8]/25 via-[#2563EB]/15 to-transparent blur-3xl"
            aria-hidden="true"
          />

          {/* Top edge light-beam specular reflection */}
          <div
            className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#60A5FA] to-transparent opacity-80"
            aria-hidden="true"
          />

          {/* Shimmering grain texture overlay */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-25 mix-blend-overlay"
            aria-hidden="true"
          >
            <filter id="footerGrainTexture">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.75"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#footerGrainTexture)" />
          </svg>

          {/* Inner 3-Column Grid: Brand + Quick Links + Explore */}
          <div className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-12 lg:gap-10">
            {/* Col 1: Logo, Mission Description & Social Media Icons */}
            <div className="sm:col-span-2 md:col-span-5">
              <div className="inline-flex flex-col items-center rounded-2xl bg-white px-4 py-2.5 shadow-sm">
                <img
                  src="/college-apa-logo.png"
                  alt={agencyConfig.brandName}
                  className="h-10 w-auto object-contain"
                />
                <span
                  style={{ fontFamily: '"Cinzel", serif' }}
                  className="mt-1.5 text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#0F2239] uppercase leading-none"
                >
                  RIGHT CHOICE
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                11+ years of trusted admission advisory guiding students across 1300+ accredited Engineering, Medical, Paramedical, Agriculture, Law, Arts &amp; Science, and PG institutions in Tamil Nadu.
              </p>

              {/* Govt MSME Trust Badge */}
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-medium">
                  MSME Reg: <strong className="text-white">{agencyConfig.udyamRegistration}</strong>
                </span>
              </div>

              {/* Social Links Row (WhatsApp, Facebook, Instagram, LinkedIn — icons only) */}
              <div className="mt-6">
                <p className="text-[11px] font-bold tracking-[0.16em] text-slate-400 uppercase">
                  Follow Us On
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${agencyConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="Chat on WhatsApp"
                    className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-gradient-to-br hover:from-[#25D366] hover:to-[#16A34A] hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-[#25D366] transition-colors duration-200 group-hover:fill-white"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.6 5.95L0 24l6.3-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.55 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.51-5.28C2.18 6.45 6.62 2.02 12.07 2.02c2.64 0 5.12 1.03 6.98 2.9a9.8 9.8 0 0 1 2.9 6.98c0 5.45-4.44 9.9-9.88 9.9Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
                    </svg>
                  </a>

                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/profile.php?id=61597142487869"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Follow on Facebook"
                    className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/70 hover:bg-gradient-to-br hover:from-[#1877F2] hover:to-[#0C5CD4] hover:shadow-lg hover:shadow-blue-500/30 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-[#4A96FF] transition-colors duration-200 group-hover:fill-white"
                      aria-hidden="true"
                    >
                      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.89v2.25h3.32l-.53 3.49h-2.79V24C19.61 23.08 24 18.09 24 12.07Z" />
                    </svg>
                  </a>

                  {/* Instagram */}
                  <a
                    href={agencyConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    title="Follow on Instagram"
                    className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-pink-400/70 hover:bg-gradient-to-br hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:shadow-lg hover:shadow-pink-500/30 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-[#F472B6] transition-colors duration-200 group-hover:fill-white"
                      aria-hidden="true"
                    >
                      <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.12 1.39A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.78.71 1.44 1.39 2.12a5.9 5.9 0 0 0 2.12 1.39c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.12-1.39 5.9 5.9 0 0 0 1.39-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.39-2.12A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href={agencyConfig.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="Connect on LinkedIn"
                    className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-400/70 hover:bg-gradient-to-br hover:from-[#0A66C2] hover:to-[#004182] hover:shadow-lg hover:shadow-sky-500/30 active:scale-95"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 fill-[#38BDF8] transition-colors duration-200 group-hover:fill-white"
                      aria-hidden="true"
                    >
                      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div className="md:col-span-3">
              <h4 className="font-display text-base font-bold text-white relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-[#2563EB]">
                Quick Links
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home')}
                    className="flex items-center gap-2 hover:text-[#60A5FA] transition-colors cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('about')}
                    className="flex items-center gap-2 hover:text-[#60A5FA] transition-colors cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('scholarships')}
                    className="flex items-center gap-2 hover:text-[#60A5FA] transition-colors cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> Scholarship
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('gallery')}
                    className="flex items-center gap-2 hover:text-[#60A5FA] transition-colors cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> Gallery
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Explore */}
            <div className="md:col-span-4">
              <h4 className="font-display text-base font-bold text-white relative pb-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-[#2563EB]">
                Explore Admissions
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('categories')}
                    className="flex items-start gap-2 hover:text-[#60A5FA] transition-colors text-left cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> Courses offered by Top Colleges
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('zones')}
                    className="flex items-start gap-2 hover:text-[#60A5FA] transition-colors text-left cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> Top Colleges in Tamilnadu
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('right-path')}
                    className="flex items-start gap-2 hover:text-[#60A5FA] transition-colors text-left cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> How to Choose Right Path
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('application')}
                    className="flex items-start gap-2 hover:text-[#60A5FA] transition-colors text-left cursor-pointer"
                  >
                    <span className="text-[#38BDF8]">•</span> Admission Form
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ========================================================
            ROW 3: Bottom Copyright Bar
            ======================================================== */}
        <div className="grid grid-cols-1 items-center gap-3 border-t border-white/10 py-6 text-xs text-slate-400 md:grid-cols-3">
          <p className="text-center md:text-left">
            Copyright &copy; {agencyConfig.copyrightYear}{' '}
            <span className="font-bold text-[#60A5FA]">College APA</span>. All Rights Reserved.
          </p>

          <p className="text-center">
            Developed by{' '}
            <a
              href="https://www.develupsolutionz.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#38BDF8] no-underline transition-colors hover:text-white"
            >
              DevelUp Solutionz
            </a>
          </p>

          <div className="flex items-center justify-center gap-6 md:justify-end">
            <button
              type="button"
              onClick={() => onOpenLegal ? onOpenLegal('privacy') : onNavigate('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal ? onOpenLegal('terms') : onNavigate('about')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Condition
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
