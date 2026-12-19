import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import {
  ARTICLE_CARDS,
  CLASSIFIED_ITEMS,
  FOOTER_COLUMNS,
  type ArticleCardItem,
  type ClassifiedItem,
} from '../data/siteData';
import {
  FacebookGlyph,
  InstagramGlyph,
  PinterestGlyph,
  TwitterGlyph,
} from './SocialIcons';

interface BottomSectionsProps {
  onAction: (title: string, message: string) => void;
  onSelectArticle: (article: ArticleCardItem) => void;
  onSelectClassified: (item: ClassifiedItem) => void;
}

export function BottomSections({
  onAction,
  onSelectArticle,
  onSelectClassified,
}: BottomSectionsProps) {
  const [classifiedOffset, setClassifiedOffset] = useState(0);
  const [activeDot, setActiveDot] = useState(0);
  const [articleOffset, setArticleOffset] = useState(0);

  const rotateArray = <T,>(items: T[], offset: number): T[] => {
    const n = items.length;
    const norm = ((offset % n) + n) % n;
    return [...items.slice(norm), ...items.slice(0, norm)];
  };

  const visibleClassifieds = rotateArray(CLASSIFIED_ITEMS, classifiedOffset);
  const visibleArticles = rotateArray(ARTICLE_CARDS, articleOffset);

  const handleClassifiedPrev = () => {
    setClassifiedOffset((prev) => prev - 1);
    setActiveDot((prev) => (prev + 4) % 5);
  };

  const handleClassifiedNext = () => {
    setClassifiedOffset((prev) => prev + 1);
    setActiveDot((prev) => (prev + 1) % 5);
  };

  return (
    <div className="w-full bg-[#ddf1e5]">
      {/* Think Pink Bahrain Banner Ad */}
      <section className="max-w-[1200px] mx-auto pt-5">
        <div className="bg-white py-4 px-4 flex items-center justify-center">
          <button
            type="button"
            onClick={() =>
              onAction(
                'Think Pink Bahrain',
                'Bahrain Breast Cancer Society — www.thinkpinkbahrain.com. Together, we save lives.'
              )
            }
            className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#cd0f41] hover:opacity-95 transition-opacity"
            aria-label="Think Pink Bahrain"
          >
            <img
              src="/assets/mib/thinkpink.png"
              alt="Think Pink Bahrain - Together, we save lives. Hers."
              className="w-[376px] max-w-full h-auto block"
              referrerPolicy="no-referrer"
            />
          </button>
        </div>
      </section>

      {/* Classifieds Section */}
      <section id="classifieds" className="max-w-[1200px] mx-auto pt-10">
        <div className="bg-white pb-6">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pr-6 sm:pr-12">
            <div className="bg-[#a3cd39] text-white font-condensed text-[20px] tracking-[0.03em] px-8 py-2.5 leading-none">
              CLASSIFIEDS
            </div>
            <div className="flex items-center gap-4 py-2 pl-6 sm:pl-0">
              <button
                type="button"
                onClick={() =>
                  onAction('All Classifieds', 'Browse community listings across furniture, electronics, and school books in Bahrain.')
                }
                className="font-condensed text-[16px] text-[#333333] hover:text-[#cd0f41] tracking-wide transition-colors whitespace-nowrap"
              >
                VIEW ALL
              </button>
              <button
                type="button"
                onClick={() =>
                  onAction('Post A Free Ad', 'Sign in to Mums in Bahrain to publish your free classified listing.')
                }
                className="bg-[#a3cd39] hover:bg-[#8ab327] text-white font-condensed text-[16px] tracking-wide px-3.5 py-2 leading-none transition-colors whitespace-nowrap"
              >
                POST A FREE AD
              </button>
            </div>
          </div>

          {/* 4-Card Classifieds Carousel */}
          <div className="relative px-10 sm:px-[70px] pt-7">
            <button
              type="button"
              aria-label="Previous classifieds"
              onClick={handleClassifiedPrev}
              className="absolute left-2 sm:left-5 top-[42%] -translate-y-1/2 text-[#a3cd39] hover:text-[#75a428] transition-colors p-1"
            >
              <ChevronLeft className="w-8 h-8" strokeWidth={1.6} />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {visibleClassifieds.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectClassified(item)}
                  className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3cd39]"
                >
                  <div className="w-full h-[148px] overflow-hidden bg-[#f4f4f4]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="pt-4">
                    <div className="font-condensed text-[16px] text-[#333333] tracking-[0.02em] truncate">
                      {item.category}
                    </div>
                    <div className="mt-1.5 text-[18px] font-light text-[#555555] leading-snug line-clamp-2 group-hover:text-[#cd0f41] transition-colors">
                      {item.title}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Next classifieds"
              onClick={handleClassifiedNext}
              className="absolute right-2 sm:right-5 top-[42%] -translate-y-1/2 text-[#a3cd39] hover:text-[#75a428] transition-colors p-1"
            >
              <ChevronRight className="w-8 h-8" strokeWidth={1.6} />
            </button>
          </div>

          {/* 5 Pagination Dots */}
          <div className="flex items-center justify-center gap-3 pt-7">
            {[0, 1, 2, 3, 4].map((dot) => (
              <button
                key={dot}
                type="button"
                aria-label={`Classifieds slide ${dot + 1}`}
                onClick={() => {
                  setActiveDot(dot);
                  setClassifiedOffset(dot);
                }}
                className={`w-[12px] h-[12px] rounded-full transition-colors ${
                  activeDot === dot ? 'bg-[#a3cd39]' : 'bg-[#dcdcdc] hover:bg-[#c0c0c0]'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4-Card Articles / Guides Section */}
      <section className="max-w-[1200px] mx-auto pt-10">
        <div className="bg-white px-5 pt-2 pb-10">
          {/* Top-right Carousel Arrows */}
          <div className="flex items-center justify-end gap-2 pb-2 pr-2">
            <button
              type="button"
              aria-label="Previous guides"
              onClick={() => setArticleOffset((prev) => prev - 1)}
              className="text-[#a3cd39] hover:text-[#75a428] transition-colors p-1"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
            </button>
            <button
              type="button"
              aria-label="Next guides"
              onClick={() => setArticleOffset((prev) => prev + 1)}
              className="text-[#a3cd39] hover:text-[#75a428] transition-colors p-1"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {visibleArticles.map((card) => (
              <article
                key={card.id}
                className="flex flex-col border border-[#ededed] bg-white"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(card)}
                  className="block w-full h-[193px] overflow-hidden bg-[#f4f4f4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a3cd39]"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-200"
                    referrerPolicy="no-referrer"
                  />
                </button>

                <div className="flex-1 px-5 pt-5 pb-4 flex flex-col">
                  <h3 className="font-condensed text-[21px] font-normal text-[#4c4c4c] tracking-[0.015em] leading-[1.18] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] leading-[1.6] text-[#6d7a83] flex-1">
                    {card.excerpt}
                  </p>
                </div>

                {/* Colored Hairline + Readmore / Share footer + bottom bar */}
                <div className="px-5">
                  <div
                    className="border-t pt-3 pb-3 flex items-center justify-between gap-2"
                    style={{ borderTopColor: card.accentColor }}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectArticle(card)}
                      className="inline-flex items-center gap-2 text-[14px] text-[#666666] hover:text-[#cd0f41] transition-colors"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-[#cfcfcf]"
                      />
                      <span>Readmore</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onAction(
                          `Share: ${card.title}`,
                          `Copied "${card.title}" guide link from Mums in Bahrain.`
                        )
                      }
                      className="inline-flex items-center gap-2 font-condensed text-[15px] tracking-wide text-[#666666] hover:text-[#cd0f41] transition-colors"
                    >
                      <span className="w-[24px] h-[24px] rounded-full bg-[#dedede] text-white flex items-center justify-center">
                        <Plus className="w-3.5 h-3.5" strokeWidth={2.8} />
                      </span>
                      <span>SHARE</span>
                    </button>
                  </div>
                </div>
                <div className="h-[5px] w-full" style={{ backgroundColor: card.accentColor }} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Kids & Mums Meadow Illustration */}
      <div className="w-full bg-[#ddf1e5] overflow-hidden leading-none">
        <img
          src="/assets/mib/meadow_banner.png"
          alt="Mother and children riding a tandem bicycle in the park"
          className="w-full max-w-[1600px] mx-auto h-auto block select-none"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Crimson 4-Column Footer */}
      <footer className="w-full bg-[#cd0f41] text-white">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-0 pt-10 pb-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1 */}
            <div className="flex flex-col justify-between gap-7">
              <div className="space-y-8">
                {FOOTER_COLUMNS.col1.map((group) => (
                  <div key={group.heading}>
                    <h4 className="font-condensed text-[20px] font-normal tracking-[0.02em] mb-3 leading-none">
                      {group.heading}
                    </h4>
                    <ul className="space-y-2.5 text-[14px] font-bold">
                      {group.links.map((label) => (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => onAction(label, `Viewing ${label} directory on Mums in Bahrain.`)}
                            className="text-white/95 hover:underline text-left"
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onAction('Events', 'Browse family-friendly events across Bahrain.')}
                className="font-condensed text-[20px] font-normal tracking-[0.02em] text-left hover:underline leading-none"
              >
                {FOOTER_COLUMNS.col1Bottom}
              </button>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col justify-between gap-7">
              <div className="space-y-8">
                {FOOTER_COLUMNS.col2.map((group) => (
                  <div key={group.heading}>
                    <h4 className="font-condensed text-[20px] font-normal tracking-[0.02em] mb-3 leading-none">
                      {group.heading}
                    </h4>
                    <ul className="space-y-2.5 text-[14px] font-bold">
                      {group.links.map((label) => (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => onAction(label, `Viewing ${label} resources on Mums in Bahrain.`)}
                            className="text-white/95 hover:underline text-left"
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  document.getElementById('skywalk-cafe')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="font-condensed text-[20px] font-normal tracking-[0.02em] text-left hover:underline leading-none"
              >
                {FOOTER_COLUMNS.col2Bottom}
              </button>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col justify-between gap-7">
              <div className="space-y-8">
                {FOOTER_COLUMNS.col3.map((group) => (
                  <div key={group.heading}>
                    <h4 className="font-condensed text-[20px] font-normal tracking-[0.02em] mb-3 leading-none">
                      {group.heading}
                    </h4>
                    <ul className="space-y-2.5 text-[14px] font-bold">
                      {group.links.map((label) => (
                        <li key={label}>
                          <button
                            type="button"
                            onClick={() => onAction(label, `Explore ${label} with Mums in Bahrain.`)}
                            className="text-white/95 hover:underline text-left"
                          >
                            {label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onAction('Mums In Business', 'Discover mum-owned businesses and services in Bahrain.')}
                className="font-condensed text-[20px] font-normal tracking-[0.02em] text-left hover:underline leading-none"
              >
                {FOOTER_COLUMNS.col3Bottom}
              </button>
            </div>

            {/* Column 4 */}
            <div className="flex flex-col justify-between gap-7">
              <div>
                <h4 className="font-condensed text-[20px] font-normal tracking-[0.02em] mb-3 leading-none">
                  EXPLORE MUMS WEBSITE
                </h4>
                <div className="grid grid-cols-2 gap-x-4 text-[14px] font-bold">
                  <ul className="space-y-2.5">
                    {FOOTER_COLUMNS.col4Primary.map((label) => (
                      <li key={label}>
                        <button
                          type="button"
                          onClick={() => onAction(label, `Explore ${label} on Mums in Bahrain.`)}
                          className="text-white/95 hover:underline text-left"
                        >
                          {label}
                        </button>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2.5">
                    {FOOTER_COLUMNS.col4Secondary.map((label) => (
                      <li key={label}>
                        <button
                          type="button"
                          onClick={() => onAction(label, `Explore ${label} on Mums in Bahrain.`)}
                          className="text-white/95 hover:underline text-left"
                        >
                          {label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col gap-5">
                <button
                  type="button"
                  onClick={() => onAction('Contact Us', 'Get in touch with the Mums in Bahrain team.')}
                  className="font-condensed text-[20px] font-normal tracking-[0.02em] text-left hover:underline leading-none"
                >
                  CONTACT US
                </button>
                <div className="flex items-center justify-start lg:justify-end gap-3">
                  <button
                    type="button"
                    aria-label="Facebook"
                    onClick={() => onAction('Facebook', 'Visit Mums in Bahrain on Facebook.')}
                    className="w-[26px] h-[26px] rounded-[4px] bg-white text-[#cd0f41] flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <FacebookGlyph className="w-[17px] h-[17px]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Instagram"
                    onClick={() => onAction('Instagram', 'Visit Mums in Bahrain on Instagram.')}
                    className="w-[26px] h-[26px] rounded-[4px] bg-white text-[#cd0f41] flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <InstagramGlyph className="w-[17px] h-[17px]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Twitter"
                    onClick={() => onAction('Twitter', 'Visit Mums in Bahrain on Twitter.')}
                    className="w-[26px] h-[26px] rounded-[4px] bg-white text-[#cd0f41] flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <TwitterGlyph className="w-[17px] h-[17px]" />
                  </button>
                  <button
                    type="button"
                    aria-label="Pinterest"
                    onClick={() => onAction('Pinterest', 'Visit Mums in Bahrain on Pinterest.')}
                    className="w-[26px] h-[26px] rounded-[4px] bg-white text-[#cd0f41] flex items-center justify-center hover:opacity-90 transition-opacity"
                  >
                    <PinterestGlyph className="w-[17px] h-[17px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Darker Crimson Copyright Strip */}
        <div className="w-full bg-[#b10633]">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-0 h-[70px] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-white/95 py-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-6 gap-y-1">
              <span>© 2015. Mums In Bahrain. All Rights Reserved.</span>
              <span className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAction('Privacy & Disclaimer', 'Mums in Bahrain privacy policy and disclaimer notice.')}
                  className="hover:underline"
                >
                  Privacy &amp; Disclaimer
                </button>
                <span aria-hidden="true">|</span>
                <button
                  type="button"
                  onClick={() => onAction('Terms & Conditions', 'Terms and conditions for using Mums in Bahrain.')}
                  className="hover:underline"
                >
                  Terms &amp; Conditions
                </button>
              </span>
            </div>
            <div>Powered By:</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
