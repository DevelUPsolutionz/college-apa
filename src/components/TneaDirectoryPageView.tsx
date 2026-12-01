import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  FileSpreadsheet,
  MapPin,
  RotateCcw,
  Search,
} from 'lucide-react';
import { allEngineeringDirectory } from '../data/tamilNaduData';

interface TneaDirectoryPageViewProps {
  onBack: () => void;
  onBrowsePartnerColleges: () => void;
  onApplyForTneaCollege: (tneaCode: string, collegeName: string) => void;
}

const quickCityFilters = [
  'All',
  'Chennai',
  'Coimbatore',
  'Tiruchirappalli',
  'Madurai',
  'Salem',
  'Namakkal',
  'Thanjavur',
  'Erode',
  'Vellore',
  'Tirunelveli',
  'Kanyakumari',
];

export function TneaDirectoryPageView({
  onBack,
  onBrowsePartnerColleges,
  onApplyForTneaCollege,
}: TneaDirectoryPageViewProps) {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [limit, setLimit] = useState(60);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEngineeringDirectory.filter((item) => {
      const matchesCity =
        selectedCity === 'All' ||
        item.name.toLowerCase().includes(selectedCity.toLowerCase());
      if (!matchesCity) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q)
      );
    });
  }, [query, selectedCity]);

  const visible = filtered.slice(0, limit);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-[#0F2239] shadow-xs hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={onBrowsePartnerColleges}
            className="inline-flex items-center gap-2 rounded-xl border border-[#2563EB]/30 bg-blue-50 px-4 py-2 text-xs sm:text-sm font-bold text-[#1D4ED8] hover:bg-blue-100 transition-colors"
          >
            <Building2 className="h-4 w-4" />
            <span>View Partner Colleges with Fee Cards →</span>
          </button>
        </div>

        {/* Hero Banner Card */}
        <div className="mt-6 overflow-hidden rounded-3xl bg-[#0F2239] p-6 sm:p-8 lg:p-10 text-white shadow-xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-amber-300">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>Complete TNEA Counselling Master Directory</span>
              </div>
              <h1 className="font-display mt-3 text-2xl font-black sm:text-3xl lg:text-4xl">
                All {allEngineeringDirectory.length} Tamil Nadu Engineering Colleges
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
                Search every Tamil Nadu engineering institution by official TNEA Counselling Code, college name, or district, and apply directly with College APA guidance.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0">
              <div className="rounded-2xl border border-white/15 bg-white/10 px-6 py-4 text-center backdrop-blur-xs">
                <span className="block font-display text-3xl font-black tabular-nums text-white">
                  {filtered.length}
                </span>
                <span className="block text-xs font-semibold text-slate-300">
                  Colleges Matched
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Search & City Filter Card */}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(60);
                }}
                placeholder="Search TNEA code (e.g. 1, 2006, 1315) or college / city / pincode..."
                className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-3 pl-11 pr-4 text-sm font-medium text-[#0F2239] outline-none transition-colors focus:border-[#2563EB] focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {(query || selectedCity !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setSelectedCity('All');
                  setLimit(60);
                }}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          {/* Quick City Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>Filter by City / District:</span>
            </span>
            {quickCityFilters.map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setSelectedCity(city);
                    setLimit(60);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#0F2239] text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {city}
                </button>
              );
            })}
          </div>
        </div>

        {/* Directory List */}
        <div className="mt-6">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white py-16 px-6 text-center shadow-xs">
              <Building2 className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#0F2239]">
                No matching TNEA college found
              </h3>
              <p className="mt-1.5 text-sm text-slate-500">
                Try searching by 4-digit TNEA code or reset your district filter.
              </p>
            </div>
          ) : (
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5 sm:px-7">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  TNEA Code &amp; Institution Address
                </span>
                <span className="text-xs font-semibold text-slate-600">
                  Showing {visible.length} of {filtered.length} colleges
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {visible.map((item) => (
                  <div
                    key={`${item.code}-${item.name.slice(0, 24)}`}
                    className="flex flex-col justify-between gap-3 p-4 hover:bg-blue-50/40 transition-colors sm:flex-row sm:items-center sm:px-7 sm:py-4"
                  >
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <span className="inline-flex min-w-[74px] shrink-0 items-center justify-center rounded-xl bg-[#0F2239] px-3 py-1.5 text-xs font-extrabold text-white tabular-nums shadow-xs">
                        #{item.code}
                      </span>
                      <p className="text-xs font-semibold leading-relaxed text-[#0F2239] sm:text-sm">
                        {item.name}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onApplyForTneaCollege(item.code, item.name)}
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#1D4ED8] transition-colors sm:self-center"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {visible.length < filtered.length && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 80)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-[#0F2239] shadow-xs hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                Load More Colleges ({filtered.length - visible.length} remaining)
              </button>
              <button
                type="button"
                onClick={() => setLimit(filtered.length)}
                className="inline-flex items-center justify-center rounded-xl bg-[#0F2239] px-6 py-3 text-xs font-bold text-white shadow-xs hover:bg-[#1A365D] transition-colors"
              >
                Show All {filtered.length} Colleges
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
