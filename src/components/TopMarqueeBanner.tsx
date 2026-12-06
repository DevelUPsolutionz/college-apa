const marqueeItems = [
  'MEDICAL (MBBS / BDS / AYUSH)',
  'ENGINEERING (B.E. / B.TECH)',
  'PARAMEDICAL & NURSING',
  'AGRICULTURE (TNAU)',
  'LAW (BA / BBA / B.COM LLB)',
  'ARCHITECTURE (B.ARCH)',
  'ARTS & SCIENCE',
  'DIPLOMA & POLYTECHNIC',
  'MBA & MCA',
  '100% FREE ADMISSION GUIDANCE',
];

export function TopMarqueeBanner() {
  return (
    <div
      className="relative w-full overflow-hidden bg-gradient-to-r from-[#0F2239] via-[#1D4ED8] to-[#0F2239] py-2 text-white border-b border-white/15 select-none"
      aria-label="Academic Streams"
    >
      <div className="animate-marquee items-center">
        {[0, 1].map((dupIndex) => (
          <div key={dupIndex} className="flex shrink-0 items-center">
            {marqueeItems.map((item) => (
              <span
                key={`${dupIndex}-${item}`}
                className="inline-flex items-center gap-4 px-4 text-[11px] sm:text-xs font-extrabold tracking-widest uppercase whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-amber-300" aria-hidden="true">
                  ★
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
