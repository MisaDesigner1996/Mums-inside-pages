import { useMemo, useState } from 'react';
import {
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { FAMILY_DINING_VENUES, type DiningVenue } from '../data/siteData';
import { HomeGlyph } from './SocialIcons';

interface SkywalkCafeSectionProps {
  onAction: (title: string, message: string) => void;
}

type FilterKey = 'all' | 'purple-card' | 'mediterranean' | 'manama' | 'seef' | 'juffair' | 'adliya-riffa';
type ViewMode = 'grid' | 'list';

const FILTER_OPTIONS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Venues' },
  { key: 'purple-card', label: 'Purple Card' },
  { key: 'mediterranean', label: 'Mediterranean' },
  { key: 'manama', label: 'Manama' },
  { key: 'seef', label: 'Seef' },
  { key: 'juffair', label: 'Juffair' },
  { key: 'adliya-riffa', label: 'Adliya & Riffa' },
];

export function SkywalkCafeSection({ onAction }: SkywalkCafeSectionProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const purpleCardVenues = useMemo(
    () => FAMILY_DINING_VENUES.filter((v) => Boolean(v.purpleCardOffer)),
    []
  );

  const filteredVenues = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAMILY_DINING_VENUES.filter((venue) => {
      if (activeFilter === 'purple-card' && !venue.purpleCardOffer) return false;
      if (activeFilter === 'mediterranean') {
        const hay = `${venue.cuisine ?? ''} ${venue.name} ${venue.description}`.toLowerCase();
        if (!hay.includes('mediterranean')) return false;
      }
      if (activeFilter === 'manama' && venue.location?.toLowerCase() !== 'manama') return false;
      if (activeFilter === 'seef' && venue.location?.toLowerCase() !== 'seef') return false;
      if (activeFilter === 'juffair' && venue.location?.toLowerCase() !== 'juffair') return false;
      if (activeFilter === 'adliya-riffa') {
        const loc = venue.location?.toLowerCase() ?? '';
        if (loc !== 'adliya' && loc !== 'riffa') return false;
      }

      if (!q) return true;
      const searchable = [
        venue.name,
        venue.cuisine,
        venue.location,
        venue.contact,
        venue.purpleCardOffer,
        venue.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [activeFilter, query]);

  const showFeaturedStrip = activeFilter === 'all' && !query.trim();

  const handleCopyPhone = async (venue: DiningVenue, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!venue.contact) return;
    try {
      await navigator.clipboard.writeText(venue.contact);
      setCopiedId(venue.id);
      window.setTimeout(() => setCopiedId((curr) => (curr === venue.id ? null : curr)), 1800);
    } catch {
      onAction(`${venue.name} Phone`, `Contact number: ${venue.contact}`);
    }
  };

  const handleVenueClick = (venue: DiningVenue) => {
    const parts = [
      venue.purpleCardOffer ? `${venue.purpleCardOffer}.` : '',
      venue.cuisine ? `Cuisine: ${venue.cuisine}.` : '',
      venue.location ? `Location: ${venue.location}.` : '',
      venue.contact ? `Contact: ${venue.contact}.` : '',
      venue.email ? `Email: ${venue.email}.` : '',
      venue.website ? `Website: ${venue.website}.` : '',
      venue.description,
    ].filter(Boolean);
    onAction(venue.name, parts.join(' '));
  };

  const resetFilters = () => {
    setQuery('');
    setActiveFilter('all');
  };

  return (
    <main id="skywalk-cafe" className="w-full bg-[#ddf1e5] relative overflow-hidden">
      {/* Decorative side stems matching the surrounding site frame */}
      <img
        src="/assets/mib/dining_wing_left.png"
        alt=""
        aria-hidden="true"
        className="hidden xl:block absolute left-0 top-0 w-auto h-[300px] pointer-events-none select-none opacity-95"
        referrerPolicy="no-referrer"
      />
      <img
        src="/assets/mib/dining_wing_right.png"
        alt=""
        aria-hidden="true"
        className="hidden xl:block absolute right-0 top-0 w-auto h-[300px] pointer-events-none select-none opacity-95"
        referrerPolicy="no-referrer"
      />

      <div className="max-w-[1200px] mx-auto bg-white relative z-10">
        <div className="flex flex-col md:flex-row">
          {/* Unchanged Left Sidebar: Full vertical firma banner */}
          <aside className="w-full md:w-[208px] shrink-0 px-5 pt-7 pb-8 md:border-r md:border-[#f0f2f3] flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                onAction(
                  'firmabahrain',
                  'Making Moments Memorable — custom floral rose boxes and arrangements by @firmabahrain.'
                )
              }
              className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3cd39] hover:opacity-95 transition-opacity"
              aria-label="firmabahrain advertisement"
            >
              <img
                src="/assets/mib/firma_full_ad.png"
                alt="firma Making Moments Memorable - firmabahrain rose box"
                className="w-[166px] h-auto block"
                referrerPolicy="no-referrer"
              />
            </button>
          </aside>

          {/* Center Column: Breadcrumb & Banner preserved, Family Dining -> Skywalk Cafe redesigned */}
          <div className="flex-1 min-w-0 px-6 sm:px-9 pt-6 pb-12">
            {/* Breadcrumb Row */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-3 text-[14px] text-[#5e686f] pb-4 border-b border-[#eceff0]"
            >
              <button
                type="button"
                aria-label="Home"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-[#c0c7cb] hover:text-[#cd0f41] transition-colors inline-flex items-center"
              >
                <HomeGlyph className="w-[20px] h-[20px]" />
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#c0c7cb]" strokeWidth={1.8} />
              <button
                type="button"
                onClick={() =>
                  onAction('Things To Do', 'Explore family outings, dining, and activities in Bahrain.')
                }
                className="hover:text-[#cd0f41] transition-colors"
              >
                Things To Do
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#c0c7cb]" strokeWidth={1.8} />
              <button
                type="button"
                onClick={() => onAction('Activities', 'Browse fun family activities across Bahrain.')}
                className="hover:text-[#cd0f41] transition-colors"
              >
                Activities
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#c0c7cb]" strokeWidth={1.8} />
              <span className="text-[#cd0f41] font-medium">Family Dining</span>
            </nav>

            {/* Unchanged Horizontal Fabric Digital Banner Ad */}
            <div className="py-5 flex justify-center border-b border-[#eceff0]">
              <button
                type="button"
                onClick={() =>
                  onAction(
                    'Fabric Digital',
                    'Looking to build a mobile app for your business? Call 34447525 for a free consultation.'
                  )
                }
                className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd0f41] hover:opacity-95 transition-opacity max-w-full"
                aria-label="Fabric Digital mobile app advertisement"
              >
                <img
                  src="/assets/mib/fabric_banner.png"
                  alt="Fabric Digital - Looking to build mobile app for your business? Call 34447525"
                  className="w-[602px] max-w-full h-auto block"
                  referrerPolicy="no-referrer"
                />
              </button>
            </div>

            {/* Redesigned Section: Family Dining Header */}
            <header className="pt-8 pb-6 border-b border-[#e8ecee]">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="min-w-0 max-w-[68ch]">
                  <h1 className="font-condensed text-[40px] sm:text-[44px] font-semibold text-[#cd0f41] leading-[1.05] tracking-[0.01em] [text-wrap:balance]">
                    Family Dining
                  </h1>
                  <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4f5a62]">
                    Enjoy a family meal at Bahraini fun restaurants, where children can eat from specially created kids menus, take part in fun activities and visit nearby top attractions.
                  </p>
                </div>

                {/* Quiet Unboxed Directory Facts */}
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-[#6d7880] shrink-0 tabular-nums">
                  <span>{FAMILY_DINING_VENUES.length} Venues</span>
                  <span aria-hidden="true" className="text-[#c5cdd1]">
                    ·
                  </span>
                  <span>{purpleCardVenues.length} Purple Card Offers</span>
                  <span aria-hidden="true" className="text-[#c5cdd1]">
                    ·
                  </span>
                  <span>Bahrain</span>
                </div>
              </div>

              {/* Search, Filter Tabs, and View Mode Toolbar */}
              <div className="mt-7 flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative flex-1">
                    <Search
                      className="w-4 h-4 text-[#8c979e] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      strokeWidth={2}
                    />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search by restaurant, cuisine, or area (e.g. Italian, Seef, Skywalk)..."
                      aria-label="Search family dining restaurants"
                      className="w-full h-[42px] pl-10 pr-9 bg-[#f8faf9] border border-[#dce2e5] text-[14px] text-[#2d363c] placeholder:text-[#869199] focus:outline-none focus:border-[#a3cd39] focus:bg-white transition-colors"
                    />
                    {query && (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8c979e] hover:text-[#cd0f41] p-1"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  {/* Grid / List View Switch */}
                  <div
                    role="group"
                    aria-label="View layout"
                    className="inline-flex items-center border border-[#dce2e5] bg-[#f8faf9] p-1 self-start sm:self-auto shrink-0"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-pressed={viewMode === 'grid'}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'grid'
                          ? 'bg-white text-[#232b30] shadow-xs'
                          : 'text-[#667178] hover:text-[#232b30]'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Grid</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-pressed={viewMode === 'list'}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap ${
                        viewMode === 'list'
                          ? 'bg-white text-[#232b30] shadow-xs'
                          : 'text-[#667178] hover:text-[#232b30]'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>List</span>
                    </button>
                  </div>
                </div>

                {/* Clean Interactive Filter Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {FILTER_OPTIONS.map((opt) => {
                      const active = activeFilter === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setActiveFilter(opt.key)}
                          className={`px-3 py-1.5 text-[13px] font-medium transition-colors whitespace-nowrap border ${
                            active
                              ? 'bg-[#a3cd39] border-[#a3cd39] text-white'
                              : 'bg-white border-[#e0e5e7] text-[#556068] hover:border-[#a3cd39] hover:text-[#2c3439]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-3 text-[13px] text-[#6d7880] tabular-nums">
                    <span>
                      Showing {filteredVenues.length} of {FAMILY_DINING_VENUES.length}
                    </span>
                    {(activeFilter !== 'all' || query.trim()) && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="text-[#cd0f41] hover:underline font-medium"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </header>

            {/* Featured Purple Card Member Offers Strip */}
            {showFeaturedStrip && (
              <section aria-label="Purple Card Member Offers" className="pt-7 pb-8 border-b border-[#e8ecee]">
                <div className="flex items-baseline justify-between gap-4 mb-4">
                  <h2 className="font-condensed text-[23px] font-semibold text-[#2a3338] tracking-[0.01em]">
                    Purple Card Member Offers
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveFilter('purple-card')}
                    className="text-[13px] text-[#9d2d6d] hover:underline whitespace-nowrap shrink-0"
                  >
                    Filter offers
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
                  {purpleCardVenues.map((venue) => (
                    <button
                      key={venue.id}
                      type="button"
                      onClick={() => handleVenueClick(venue)}
                      className="text-left flex flex-col border border-[#e6eaec] bg-[#fafcfb] hover:border-[#a3cd39] hover:bg-white p-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3cd39]"
                    >
                      <div className="flex items-center justify-between gap-2 text-[12px] text-[#6d7880]">
                        <span>{venue.cuisine}</span>
                        <img
                          src="/assets/mib/purple_card_icon.png"
                          alt=""
                          aria-hidden="true"
                          className="w-[22px] h-[16px] object-contain shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h3 className="mt-2 font-condensed text-[22px] font-medium text-[#222a2f] leading-[1.16]">
                        {venue.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-[13.5px] font-semibold ${
                          venue.purpleCardColor === 'blue' ? 'text-[#2e6ea8]' : 'text-[#9d2d6d]'
                        }`}
                      >
                        {venue.purpleCardOffer}
                      </p>
                      <p className="mt-2.5 text-[13px] leading-[1.58] text-[#5c676e] line-clamp-2 flex-1">
                        {venue.description}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Complete Redesigned Directory: Nicole's through Skywalk Cafe */}
            <section aria-label="Family Dining directory" className="pt-7">
              <div className="flex items-baseline justify-between gap-4 mb-5">
                <h2 className="font-condensed text-[23px] font-semibold text-[#2a3338] tracking-[0.01em]">
                  {activeFilter === 'all' && !query.trim()
                    ? 'All Family Dining Venues'
                    : 'Matching Venues'}
                </h2>
                <span className="text-[12.5px] text-[#7a858c]">
                  Select any restaurant for details &amp; contact options
                </span>
              </div>

              {filteredVenues.length === 0 ? (
                <div className="border border-[#e6eaec] bg-[#fafcfb] px-6 py-12 text-center">
                  <p className="text-[15px] text-[#4c565d] font-medium">
                    No restaurants matched &ldquo;{query}&rdquo; in this filter.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-4 bg-[#a3cd39] hover:bg-[#8ab327] text-white font-condensed text-[16px] tracking-wide px-5 py-2 transition-colors"
                  >
                    CLEAR FILTERS
                  </button>
                </div>
              ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                  {filteredVenues.map((venue, idx) => {
                    const metaItems = [
                      venue.cuisine,
                      venue.location,
                    ].filter(Boolean);
                    const hasContact = Boolean(venue.contact || venue.website);

                    return (
                      <article
                        key={venue.id}
                        id={venue.id === 'skywalk-cafe' ? 'skywalk-cafe-entry' : undefined}
                        className="group flex flex-col border border-[#e5eaec] bg-white hover:border-[#b7c4c9] transition-colors p-5"
                      >
                        {/* Top subtle metadata & index */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src="/assets/mib/skywalk_icon.png"
                              alt=""
                              aria-hidden="true"
                              className="w-[34px] h-[34px] shrink-0 object-contain"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <div className="text-[12px] text-[#758087] truncate">
                                {metaItems.length > 0 ? metaItems.join(' · ') : 'Family Dining'}
                              </div>
                              <h3 className="font-condensed text-[23px] font-medium text-[#222a2f] leading-[1.14] group-hover:text-[#cd0f41] transition-colors">
                                <button
                                  type="button"
                                  onClick={() => handleVenueClick(venue)}
                                  className="text-left focus:outline-none focus-visible:underline"
                                >
                                  {venue.name}
                                </button>
                              </h3>
                            </div>
                          </div>
                          <span className="text-[12px] text-[#aeb7bc] tabular-nums shrink-0 pt-0.5">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>

                        {/* Purple Card Offer Line (unboxed, clean) */}
                        {venue.purpleCardOffer && (
                          <button
                            type="button"
                            onClick={() =>
                              onAction(
                                'Purple Card Member Offer',
                                `${venue.name}: ${venue.purpleCardOffer}. Present your Mums in Bahrain Purple Card when dining.`
                              )
                            }
                            className={`mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium self-start hover:underline ${
                              venue.purpleCardColor === 'blue' ? 'text-[#2e6ea8]' : 'text-[#9d2d6d]'
                            }`}
                          >
                            <img
                              src="/assets/mib/purple_card_icon.png"
                              alt=""
                              aria-hidden="true"
                              className="w-[20px] h-[14px] object-contain shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <span>{venue.purpleCardOffer}</span>
                          </button>
                        )}

                        {/* Clean Description */}
                        <p className="mt-3 text-[14px] leading-[1.62] text-[#556068] flex-1">
                          {venue.description}
                        </p>

                        {/* Footer Actions Row */}
                        <div className="mt-5 pt-3.5 border-t border-[#eff2f3] flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[13px]">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 min-w-0">
                            {venue.contact && (
                              <div className="inline-flex items-center gap-1.5 tabular-nums">
                                <a
                                  href={`tel:+973${venue.contact}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 text-[#3b454c] hover:text-[#cd0f41] font-medium transition-colors"
                                >
                                  <Phone className="w-3.5 h-3.5 text-[#a3cd39] shrink-0" />
                                  <span>{venue.contact}</span>
                                </a>
                                <button
                                  type="button"
                                  aria-label={`Copy phone number for ${venue.name}`}
                                  onClick={(e) => handleCopyPhone(venue, e)}
                                  className="text-[#99a3a9] hover:text-[#2c3439] transition-colors p-0.5"
                                >
                                  {copiedId === venue.id ? (
                                    <Check className="w-3.5 h-3.5 text-[#75a428]" />
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            )}

                            {venue.website && (
                              <a
                                href={`https://${venue.website}`}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-[#2e6ea8] hover:underline"
                              >
                                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                                <span>Website</span>
                              </a>
                            )}

                            {venue.email && (
                              <a
                                href={`mailto:${venue.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-[#5e686f] hover:text-[#cd0f41]"
                              >
                                <Mail className="w-3.5 h-3.5 shrink-0" />
                                <span>Email</span>
                              </a>
                            )}

                            {!hasContact && venue.location && (
                              <span className="inline-flex items-center gap-1 text-[#6d7880]">
                                <MapPin className="w-3.5 h-3.5 text-[#a3cd39]" />
                                <span>{venue.location}</span>
                              </span>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleVenueClick(venue)}
                            className="inline-flex items-center gap-1 font-condensed text-[15px] tracking-wide text-[#cd0f41] hover:text-[#a60c34] transition-colors whitespace-nowrap shrink-0 ml-auto"
                          >
                            <span>DETAILS</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                /* Clean Modern Directory List View */
                <div className="border-t border-[#e5eaec] divide-y divide-[#e5eaec]">
                  {filteredVenues.map((venue, idx) => (
                    <article
                      key={venue.id}
                      id={venue.id === 'skywalk-cafe' ? 'skywalk-cafe-entry' : undefined}
                      className="py-5 px-2 hover:bg-[#f9fbfa] transition-colors flex flex-col lg:flex-row lg:items-start gap-4"
                    >
                      <div className="flex items-start gap-3 lg:w-[300px] shrink-0">
                        <span className="text-[12px] text-[#aeb7bc] tabular-nums pt-2 w-5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <img
                          src="/assets/mib/skywalk_icon.png"
                          alt=""
                          aria-hidden="true"
                          className="w-[34px] h-[34px] shrink-0 object-contain mt-0.5"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <h3 className="font-condensed text-[22px] font-medium text-[#222a2f] leading-[1.15]">
                            <button
                              type="button"
                              onClick={() => handleVenueClick(venue)}
                              className="text-left hover:text-[#cd0f41] transition-colors"
                            >
                              {venue.name}
                            </button>
                          </h3>
                          <p className="mt-1 text-[12.5px] text-[#758087]">
                            {[venue.cuisine, venue.location].filter(Boolean).join(' · ') || 'Family Dining'}
                          </p>
                          {venue.purpleCardOffer && (
                            <p
                              className={`mt-1 inline-flex items-center gap-1.5 text-[12.5px] font-medium ${
                                venue.purpleCardColor === 'blue' ? 'text-[#2e6ea8]' : 'text-[#9d2d6d]'
                              }`}
                            >
                              <img
                                src="/assets/mib/purple_card_icon.png"
                                alt=""
                                aria-hidden="true"
                                className="w-[18px] h-[13px] object-contain shrink-0"
                                referrerPolicy="no-referrer"
                              />
                              <span>{venue.purpleCardOffer}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex-1 min-w-0 text-[14px] leading-[1.6] text-[#556068] pl-8 lg:pl-0">
                        <p>{venue.description}</p>
                        {(venue.website || venue.email) && (
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px]">
                            {venue.website && (
                              <a
                                href={`https://${venue.website}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[#2e6ea8] hover:underline"
                              >
                                {venue.website}
                              </a>
                            )}
                            {venue.email && (
                              <a
                                href={`mailto:${venue.email}`}
                                className="text-[#5e686f] hover:text-[#cd0f41] hover:underline"
                              >
                                {venue.email}
                              </a>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex lg:flex-col items-center lg:items-end justify-between gap-2 pl-8 lg:pl-0 lg:w-[130px] shrink-0">
                        {venue.contact ? (
                          <a
                            href={`tel:+973${venue.contact}`}
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#3b454c] hover:text-[#cd0f41] tabular-nums whitespace-nowrap"
                          >
                            <Phone className="w-3.5 h-3.5 text-[#a3cd39]" />
                            <span>{venue.contact}</span>
                          </a>
                        ) : (
                          <span className="text-[12.5px] text-[#9aa4aa]">Info listing</span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleVenueClick(venue)}
                          className="font-condensed text-[15px] tracking-wide text-[#cd0f41] hover:underline whitespace-nowrap"
                        >
                          VIEW DETAILS
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
