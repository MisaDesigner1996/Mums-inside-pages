import { useState } from 'react';
import { CalendarDays, Menu, Search, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import {
  FacebookGlyph,
  HomeGlyph,
  InstagramGlyph,
  PinterestGlyph,
  TwitterGlyph,
  UserGlyph,
} from './SocialIcons';

interface HeaderProps {
  onAction: (title: string, message: string) => void;
}

export function Header({ onAction }: HeaderProps) {
  // Match the inside-page screenshot with nav dropdowns closed by default
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNavItem = NAV_ITEMS.find((item) => item.id === openMenuId) ?? null;

  const handleNavClick = (id: string) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      onAction('Search', 'Enter a keyword to search Mums in Bahrain dining, guides, and classifieds.');
      return;
    }
    onAction(
      'Search Results',
      `Showing matches for "${trimmed}". Skywalk Cafe (Marriott Executive Apartments, Manama) is currently featured on this page.`
    );
    setSearchOpen(false);
  };

  return (
    <header className="w-full relative z-30">
      {/* Top Lime Green Utility Bar */}
      <div className="w-full bg-[#a3cd39] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[61px] flex items-center justify-between gap-4">
          {/* Left utility links */}
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <a
              href="#top"
              aria-label="Mums in Bahrain Home"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-white hover:opacity-85 transition-opacity shrink-0"
            >
              <HomeGlyph className="w-6 h-6" />
            </a>
            <nav className="hidden sm:flex items-center gap-5 font-condensed text-[17px] tracking-wide leading-none">
              <button
                type="button"
                onClick={() => onAction('Forums', 'Connect with parents across General, Health, Shopping, and Moving to Bahrain forum topics.')}
                className="text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
              >
                FORUMS
              </button>
              <button
                type="button"
                onClick={() => onAction('Blog', 'Explore parenting advice, local family reviews, and community stories from Bahrain.')}
                className="text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
              >
                BLOG
              </button>
              <button
                type="button"
                onClick={() => onAction('Contact Us', 'Reach Mums in Bahrain at mumsinbahrain.net or follow our social channels for updates.')}
                className="text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
              >
                CONTACT US
              </button>
            </nav>
          </div>

          {/* Right utility icons + auth + search */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-4 pr-2">
              <button
                type="button"
                aria-label="Facebook"
                onClick={() => onAction('Facebook', 'Follow Mums in Bahrain on Facebook for community events and family updates.')}
                className="text-white hover:opacity-85 transition-opacity"
              >
                <FacebookGlyph className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                aria-label="Instagram"
                onClick={() => onAction('Instagram', 'Follow @mumsinbahrain on Instagram for daily Bahrain highlights.')}
                className="text-white hover:opacity-85 transition-opacity"
              >
                <InstagramGlyph className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                aria-label="Twitter"
                onClick={() => onAction('Twitter', 'Follow Mums in Bahrain on Twitter for news and alerts.')}
                className="text-white hover:opacity-85 transition-opacity"
              >
                <TwitterGlyph className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                aria-label="Pinterest"
                onClick={() => onAction('Pinterest', 'Browse Mums in Bahrain family ideas and recipes on Pinterest.')}
                className="text-white hover:opacity-85 transition-opacity"
              >
                <PinterestGlyph className="w-[18px] h-[18px]" />
              </button>
              <button
                type="button"
                aria-label="Events Calendar"
                onClick={() => onAction('Events Calendar', 'View upcoming family events, workshops, and school holidays in Bahrain.')}
                className="text-white hover:opacity-85 transition-opacity"
              >
                <CalendarDays className="w-[19px] h-[19px]" strokeWidth={1.8} />
              </button>
            </div>

            <div className="flex items-center gap-2 font-condensed text-[17px] tracking-wide leading-none">
              <UserGlyph className="w-5 h-5 text-white shrink-0" />
              <button
                type="button"
                onClick={() => onAction('Member Login', 'Sign in to access Mums in Bahrain forums, Purple Card offers, and classified ads.')}
                className="text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
              >
                LOGIN
              </button>
              <span className="text-[#567418] text-[14px] select-none">|</span>
              <button
                type="button"
                onClick={() => onAction('Register', 'Create a Mums in Bahrain member account to post free classifieds and join community discussions.')}
                className="text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
              >
                REGISTER
              </button>
            </div>

            <button
              type="button"
              aria-label="Search site"
              onClick={() => setSearchOpen((v) => !v)}
              className="w-[42px] h-[42px] bg-white text-[#a3cd39] border-b-[3px] border-[#789d1b] flex items-center justify-center hover:bg-[#f7fbf0] transition-colors shrink-0"
            >
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" strokeWidth={2.5} />}
            </button>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden w-10 h-10 bg-[#8eb62a] text-white flex items-center justify-center shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Inline search bar when toggled */}
        {searchOpen && (
          <div className="bg-[#93bc2d] border-t border-white/20">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-[1200px] mx-auto px-4 sm:px-6 py-3 flex items-center gap-3"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search family dining, Skywalk Cafe, schools, classifieds..."
                autoFocus
                className="flex-1 bg-white text-[#333333] px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#cd0f41]"
              />
              <button
                type="submit"
                className="bg-[#cd0f41] text-white font-condensed text-base tracking-wide px-5 py-2 hover:bg-[#b10633] transition-colors whitespace-nowrap shrink-0"
              >
                SEARCH
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Logo Header Band */}
      <div className="w-full bg-[#ddf1e5]">
        <div className="max-w-[1200px] mx-auto h-[119px] px-4 sm:px-0 flex items-center justify-between">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd0f41]"
          >
            <img
              src="/assets/mib/logo.png"
              alt="Mums In Bahrain"
              className="w-[216px] h-auto block select-none"
              referrerPolicy="no-referrer"
            />
          </a>
        </div>
      </div>

      {/* Primary Crimson Navigation Bar + Hover Mega Dropdown */}
      <div className="w-full bg-[#ddf1e5]">
        <div
          className="max-w-[1200px] mx-auto relative"
          onMouseLeave={() => setOpenMenuId(null)}
        >
          <nav
            aria-label="Main navigation"
            className="hidden lg:grid grid-cols-8 bg-[#cd0f41] h-[60px] w-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = openMenuId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setOpenMenuId(item.id)}
                  onFocus={() => setOpenMenuId(item.id)}
                  onClick={() => handleNavClick(item.id)}
                  aria-expanded={isActive}
                  className={`relative h-full w-full flex items-center justify-center font-condensed text-[19px] tracking-[0.02em] transition-colors whitespace-nowrap px-2 ${
                    isActive
                      ? 'bg-white text-[#f05b5b]'
                      : 'bg-[#cd0f41] text-white hover:bg-[#b80c39]'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[4px] bg-[#f05b5b]"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Navigation Drawer */}
          {mobileMenuOpen && (
            <nav className="lg:hidden bg-[#cd0f41] divide-y divide-white/15">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    handleNavClick(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-5 py-3 font-condensed text-[18px] tracking-wide flex items-center justify-between ${
                    openMenuId === item.id ? 'bg-white text-[#f05b5b]' : 'text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-sm">{openMenuId === item.id ? '−' : '+'}</span>
                </button>
              ))}
            </nav>
          )}

          {/* Expanded Mega Dropdown Panel (overlay on desktop to prevent layout jump) */}
          {activeNavItem && (
            <div className="w-full lg:absolute lg:left-0 lg:right-0 lg:top-full z-40">
              <div className="w-full bg-white border-b-[5px] border-[#a3cd39] shadow-[0_14px_28px_rgba(0,0,0,0.12)]">
              <div className="px-6 sm:px-10 lg:px-[78px] pt-8 pb-6 flex flex-col lg:flex-row items-start justify-between gap-10">
                {/* Columns */}
                <div
                  className={`flex-1 w-full grid gap-8 sm:gap-10 ${
                    activeNavItem.columns.length >= 3
                      ? 'grid-cols-1 sm:grid-cols-3'
                      : activeNavItem.columns.length === 2
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1'
                  }`}
                >
                  {activeNavItem.columns.map((col) => (
                    <div key={col.heading} className="min-w-0">
                      <h3 className="font-condensed text-[20px] font-normal text-[#f05b5b] tracking-[0.02em] mb-4 leading-tight">
                        {col.heading}
                      </h3>
                      <ul className="space-y-3">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                if (link.href === '#skywalk-cafe') {
                                  document
                                    .getElementById('skywalk-cafe')
                                    ?.scrollIntoView({ behavior: 'smooth' });
                                  return;
                                }
                                onAction(
                                  link.label,
                                  `${link.label} section inside Mums in Bahrain (${activeNavItem.label}).`
                                );
                              }}
                              className="text-[15px] text-[#5c6870] hover:text-[#cd0f41] transition-colors text-left leading-snug"
                            >
                              {link.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Ramadan Poster (exact asset inside COMMUNITY dropdown) */}
                {activeNavItem.showRamadanAd && (
                  <div className="shrink-0 mx-auto lg:mx-0">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenuId(null);
                        onAction(
                          'Celebrate Ramadan with Mums in Bahrain',
                          '8th Edition Ramadan Guide featuring family recipes, Ramadan Kareem specials, and community highlights.'
                        );
                      }}
                      className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3cd39] hover:opacity-95 transition-opacity"
                      aria-label="Celebrate Ramadan with Mums in Bahrain 8th Edition"
                    >
                      <img
                        src="/assets/mib/ramadan_ad.png"
                        alt="Celebrate Ramadan with Mums in Bahrain - 8th Edition"
                        className="w-[274px] max-w-full h-auto block"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          )}
        </div>
      </div>

    </header>
  );
}
