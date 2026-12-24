import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Filter,
  GraduationCap,
  MapPin,
  MessageCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import { agencyConfig } from '../data/agencyConfig';
import type { College, CollegeType, Zone } from '../types/admissions';
import { FilterDropdown } from './FilterDropdown';

interface CollegesPageViewProps {
  zones: Zone[];
  colleges: College[];
  selectedZoneId: string | null;
  selectedCategory?: CollegeType | 'All';
  onChangeZone: (zoneId: string | null) => void;
  onChangeCategory?: (category: CollegeType | 'All') => void;
  onSelectCollege: (college: College) => void;
  onApplyCollege?: (college: College) => void;
  onBackToZones: () => void;
  onOpenTneaDirectory?: () => void;
}

const collegeTypes: Array<CollegeType | 'All'> = [
  'All',
  'Engineering',
  'Paramedical & Nursing',
  'Law',
  'Agriculture',
  'Architecture',
  'Arts & Science',
  'Diploma',
  'MBA & MCA',
  'Education',
];

const ZONE_DISTRICT_ORDER: Record<string, string[]> = {
  coimbatore: ['Coimbatore', 'Tiruppur', 'Erode', 'Karur', 'Nilgiris'],
  chennai: [
    'Chennai',
    'Chengalpattu',
    'Chennai & Chengalpattu',
    'Kancheepuram',
    'Thiruvallur',
    'Ranipet',
    'Vellore',
  ],
  trichy: [
    'Trichy',
    'Perambalur',
    'Thanjavur',
    'Tiruvarur',
    'Nagapattinam',
    'Mayiladuthurai',
    'Pudukottai',
  ],
  'salem-namakkal': ['Salem', 'Namakkal', 'Dharmapuri', 'Krishnagiri'],
  villupuram: [
    'Villupuram',
    'Kallakurichi',
    'Cuddalore',
    'Ariyalur',
    'Thirupattur',
    'Thiruvannamalai',
  ],
  'madurai-tirunelveli': [
    'Madurai',
    'Dindigul',
    'Theni',
    'Sivaganga',
    'Ramanathapuram',
    'Virudhunagar',
    'Tirunelveli',
    'Tenkasi',
    'Thoothukudi',
    'Kanniyakumari',
  ],
};

function getDistrictRank(zoneId: string, district: string): number {
  const order = ZONE_DISTRICT_ORDER[zoneId];
  if (!order) return 999;
  const idx = order.findIndex((d) => d.toLowerCase() === district.toLowerCase());
  return idx === -1 ? 999 : idx;
}

export function CollegesPageView({
  zones,
  colleges,
  selectedZoneId,
  selectedCategory,
  onChangeZone,
  onChangeCategory,
  onSelectCollege,
  onApplyCollege,
  onBackToZones,
}: CollegesPageViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [internalType, setInternalType] = useState<CollegeType | 'All'>('All');
  const selectedType = selectedCategory !== undefined ? selectedCategory : internalType;
  const setSelectedType = (val: CollegeType | 'All') => {
    setInternalType(val);
    onChangeCategory?.(val);
  };
  const [visibleLimit, setVisibleLimit] = useState<number>(18);

  const activeZone = zones.find((z) => z.id === selectedZoneId) ?? null;

  const zoneColleges = useMemo(() => {
    if (!selectedZoneId) return colleges;
    return colleges
      .filter((c) => c.zoneId === selectedZoneId)
      .sort(
        (a, b) =>
          getDistrictRank(selectedZoneId, a.district) -
          getDistrictRank(selectedZoneId, b.district)
      );
  }, [colleges, selectedZoneId]);

  const filteredColleges = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return zoneColleges.filter((college) => {
      if (selectedType !== 'All' && college.type !== selectedType) {
        return false;
      }
      if (!q) return true;

      const matchesCollege =
        college.name.toLowerCase().includes(q) ||
        college.shortName.toLowerCase().includes(q) ||
        college.district.toLowerCase().includes(q) ||
        college.location.toLowerCase().includes(q) ||
        college.type.toLowerCase().includes(q) ||
        (college.tneaCode && college.tneaCode.includes(q));

      const matchesCourse = college.courses.some(
        (course) =>
          course.name.toLowerCase().includes(q) ||
          course.department.toLowerCase().includes(q)
      );

      return matchesCollege || matchesCourse;
    });
  }, [zoneColleges, selectedType, searchQuery]);

  const displayedColleges = filteredColleges.slice(0, visibleLimit);
  const hasMore = filteredColleges.length > visibleLimit;

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedType('All');
    onChangeZone(null);
    setVisibleLimit(18);
  };

  return (
    <div className="pt-4 pb-10 sm:pt-5 sm:pb-12 bg-[#F8FAFC] min-h-[75vh]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-3">
          <button
            type="button"
            onClick={onBackToZones}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-[#0F2239] shadow-xs hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Zones
          </button>
        </div>

        {/* Page Banner in Clean White Card */}
        <div className="mt-1 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-[#0F2239] sm:text-4xl">
              {activeZone ? `${activeZone.name} Colleges` : 'Top Colleges in Tamilnadu'}
            </h2>
          </div>

          {/* Search & Filter Controls */}
          <div className="mt-6 grid gap-3 border-t border-slate-100 pt-5 md:grid-cols-12">
            <div className="relative md:col-span-6">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search college name, course, or city..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0F2239] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <FilterDropdown
                value={selectedZoneId ?? 'all'}
                onChange={(val) => onChangeZone(val === 'all' ? null : val)}
                icon={MapPin}
                ariaLabel="Filter by zone"
                options={[
                  { value: 'all', label: 'All Zones' },
                  ...zones.map((z) => ({ value: z.id, label: z.name })),
                ]}
              />
            </div>

            <div className="md:col-span-3">
              <FilterDropdown
                value={selectedType}
                onChange={(val) => setSelectedType(val as CollegeType | 'All')}
                icon={Filter}
                ariaLabel="Filter by stream"
                options={collegeTypes.map((type) => ({
                  value: type,
                  label: type === 'All' ? 'All Streams' : type,
                }))}
              />
            </div>
          </div>
        </div>

        {/* Colleges Grid in Edura Card Style */}
        <AnimatePresence mode="wait">
          {filteredColleges.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-[#0F2239]">
                <GraduationCap className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-[#0F2239]">
                No Colleges Found
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-slate-500">
                No institutions matched your current filters. Try resetting search criteria or selecting another district.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0F2239] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#1A365D]"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={selectedZoneId ?? 'all'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-8"
            >
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {displayedColleges.map((college, idx) => (
                  <motion.article
                    key={college.id}
                    layout
                    whileHover={{ y: -4 }}
                    className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#0F2239] hover:shadow-xl hover:shadow-slate-900/5"
                  >
                    <div>
                      {/* Top Campus Image Banner */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                        <img
                          src={college.imageUrl || college.fallbackImageUrl || '/hero-bg.jpg'}
                          alt={`${college.shortName} campus`}
                          loading={idx < 6 ? 'eager' : 'lazy'}
                          fetchPriority={idx < 6 ? 'high' : 'auto'}
                          decoding="async"
                          onError={(e) => {
                            const img = e.currentTarget;
                            const fallback = college.fallbackImageUrl || '/hero-bg.jpg';
                            if (img.dataset.fallbackApplied) return;
                            img.dataset.fallbackApplied = '1';
                            img.src = fallback;
                          }}
                          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />

                        {/* Subtle readability scrim */}
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F2239]/65 via-transparent to-black/25"
                          aria-hidden="true"
                        />

                        {/* Top-Right Floating Badges */}
                        <div className="absolute top-3 right-3 left-3 flex flex-wrap items-center justify-end gap-1.5">
                          <span className="rounded-full bg-white/95 backdrop-blur-xs px-2.5 py-1 text-[11px] font-bold text-[#0F2239] shadow-xs">
                            {college.type}
                          </span>
                        </div>


                      </div>

                      {/* Card Body */}
                      <div className="px-5 pt-4 pb-0 sm:px-6 sm:pt-5">
                        <h3 className="font-display text-lg font-bold leading-snug text-[#0F2239] transition-colors group-hover:text-[#1A365D]">
                          {college.name}
                        </h3>

                        <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                          <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{college.location} ({college.district})</span>
                        </div>

                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
                          {college.shortDescription}
                        </p>

                        {/* Accreditation */}
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          <span className="inline-flex items-center rounded-md bg-slate-50 border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                            {college.accreditation}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="mx-5 mt-3 mb-4 flex items-center justify-between border-t border-slate-100 pt-3 sm:mx-6 sm:mb-5">
                      <a
                        href={`https://wa.me/${agencyConfig.whatsappNumber}?text=${encodeURIComponent(
                          `Hello College APA,\nI would like to know more details about admission, courses, and fee structure.\n\nName: \nMobile Number: \nCollege: ${college.name} (${college.district})\nCourse: `
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/wa inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-800 shadow-xs transition-all duration-200 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white hover:shadow-sm hover:shadow-emerald-500/25"
                      >
                        <MessageCircle className="h-4 w-4 text-[#16A34A] transition-colors group-hover/wa:text-white" />
                        <span>Know More</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => (onApplyCollege ? onApplyCollege(college) : onSelectCollege(college))}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#1D4ED8]"
                      >
                        Apply Now &rarr;
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>

              {hasMore && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + 18)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#0F2239] shadow-xs transition-colors hover:bg-slate-50 hover:border-[#0F2239]"
                  >
                    Load More Colleges
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
