import { useMemo, useState } from 'react';
import { ArrowRight, Building2, FileSpreadsheet, Search, X } from 'lucide-react';
import { allEngineeringDirectory } from '../data/tamilNaduData';

interface TneaMasterDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyForTneaCollege: (tneaCode: string, collegeName: string) => void;
}

export function TneaMasterDirectoryModal({
  isOpen,
  onClose,
  onApplyForTneaCollege,
}: TneaMasterDirectoryModalProps) {
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(50);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEngineeringDirectory;
    return allEngineeringDirectory.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const visible = filtered.slice(0, limit);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tnea-directory-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-[#0F2239] px-5 py-4 sm:px-7 sm:py-5 text-white">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold text-amber-300">
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Complete TNEA Master Directory</span>
            </div>
            <h2
              id="tnea-directory-title"
              className="font-display mt-1.5 text-xl font-extrabold sm:text-2xl"
            >
              All {allEngineeringDirectory.length} Tamil Nadu Engineering Colleges
            </h2>
            <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">
              Search by TNEA Counselling Code, College Name, or District/Pincode.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close TNEA Directory"
            className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="border-b border-slate-200 bg-[#F8FAFC] px-5 py-3.5 sm:px-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(50);
                }}
                placeholder="Search TNEA code (e.g. 2006, 1315) or college / city name..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F2239] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-blue-100"
              />
            </div>
            <p className="text-xs font-semibold text-slate-600 shrink-0">
              Showing {visible.length} of {filtered.length} colleges
            </p>
          </div>
        </div>

        {/* Directory List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {filtered.length === 0 ? (
            <div className="py-14 text-center">
              <Building2 className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-bold text-[#0F2239]">
                No matching TNEA college found for "{query}"
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try searching by 4-digit TNEA code or city name (e.g., Chennai, Coimbatore, Trichy).
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
              {visible.map((item) => (
                <div
                  key={`${item.code}-${item.name.slice(0, 20)}`}
                  className="flex flex-col justify-between gap-3 p-3.5 hover:bg-blue-50/40 transition-colors sm:flex-row sm:items-center sm:px-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="inline-flex min-w-[68px] shrink-0 items-center justify-center rounded-lg bg-[#0F2239] px-2.5 py-1.5 text-xs font-extrabold text-white tabular-nums">
                      #{item.code}
                    </span>
                    <p className="text-xs font-semibold leading-relaxed text-[#0F2239] sm:text-sm">
                      {item.name}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onApplyForTneaCollege(item.code, item.name)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8] transition-colors sm:self-center"
                  >
                    <span>Apply</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {visible.length < filtered.length && (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + 60)}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-[#0F2239] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                Load More Colleges ({filtered.length - visible.length} remaining)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
