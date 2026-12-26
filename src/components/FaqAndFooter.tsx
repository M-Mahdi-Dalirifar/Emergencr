import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import {
  BRAND_ASSETS,
  CONTACT_PLACEHOLDERS,
  FAQ_ITEMS,
  HERO_COPY,
  NAV_LINKS,
  resolveNavHref,
} from '../data/programData';

interface FaqAndFooterProps {
  onRegisterClick: () => void;
}

export function FaqAndFooter({ onRegisterClick }: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* K. FAQ Accordion */}
      <section
        id="faq"
        className="scroll-mt-16 w-full bg-[#FFFBE7] border-b border-[#253E28]/15 py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
          <div className="pb-10 border-b border-[#253E28]/15">
            <p className="text-xs font-semibold tracking-wider text-[#FF5A36]">
              پاسخ به پرسش‌های شما
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-tight text-[#253E28]">
              سوالات متداول
            </h2>
          </div>

          <div className="divide-y divide-[#253E28]/15 border-b border-[#253E28]/15">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const triggerId = `faq-trigger-${idx}`;

              return (
                <div key={item.question}>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-right cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1679C5]"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-en-display text-xs sm:text-sm font-bold tabular-nums-fa text-[#253E28]/40 group-hover:text-[#FF5A36] transition-colors shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-[#253E28] group-hover:text-[#1679C5] transition-colors">
                        {item.question}
                      </span>
                    </span>
                    <span
                      className={`h-8 w-8 shrink-0 inline-flex items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#FF5A36] bg-[#FF5A36] text-[#FFFBE7]'
                          : 'border-[#253E28]/20 text-[#253E28] group-hover:border-[#253E28]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-7 pr-8 sm:pr-11 pl-4 max-w-[70ch]"
                    >
                      <p className="text-sm sm:text-[15px] leading-[1.95] text-[#253E28]/80">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* L. Final CTA */}
      <section className="relative w-full overflow-hidden bg-[#253E28] text-[#FFFBE7] py-20 sm:py-24 lg:py-32">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-20"
        >
          <path
            d="M0 100 L420 100 L460 100 L480 65 L500 130 L522 35 L546 125 L568 100 L960 100 L1000 100 L1022 72 L1042 122 L1065 48 L1086 118 L1106 100 L1440 100"
            stroke="#1679C5"
            strokeWidth="2"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_ASSETS.emergenceSymbolE}
                  alt=""
                  aria-hidden="true"
                  className="h-7 w-auto object-contain"
                />
                <span
                  dir="ltr"
                  className="font-en-display text-xs sm:text-sm font-bold tracking-[0.14em] text-[#FF5A36]"
                >
                  {HERO_COPY.wordmark}
                </span>
              </div>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-black leading-[1.25] text-[#FFFBE7] [text-wrap:balance]">
                آماده‌اید از یادگیری به خلق اثر در سلامت برسید؟
              </h2>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex items-center justify-center rounded-full bg-[#FF5A36] px-8 py-4 text-sm sm:text-base font-bold text-[#FFFBE7] hover:bg-[#1679C5] transition-colors duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFBE7] focus-visible:ring-offset-2 focus-visible:ring-offset-[#253E28]"
              >
                {HERO_COPY.primaryCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with official EMERGENCE E symbol and both official organizer logos */}
      <footer
        id="about-us"
        className="scroll-mt-16 w-full bg-[#1b2f1d] text-[#FFFBE7]/80 border-t border-[#FFFBE7]/12"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFFBE7]/12">
            {/* Brand identity */}
            <div className="md:col-span-5 flex flex-col items-start gap-5">
              <div className="flex items-center gap-3">
                <img
                  src={BRAND_ASSETS.emergenceSymbolE}
                  alt="EMERGENCE"
                  className="h-9 w-auto object-contain"
                />
                <span
                  dir="ltr"
                  className="font-en-display text-2xl font-black tracking-[-0.04em] text-[#FFFBE7]"
                >
                  {HERO_COPY.wordmark}
                </span>
              </div>

              {/* Clean warm-ivory backing plate so official color logos retain full contrast & integrity */}
              <div
                dir="ltr"
                className="inline-flex items-center gap-5 bg-[#FFFBE7] px-5 py-3.5 border border-[#FFFBE7]/20"
              >
                <img
                  src={BRAND_ASSETS.jaragheLogo}
                  alt="لوگوی رسمی جرقه"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
                <span
                  aria-hidden="true"
                  className="font-en-display text-lg font-light text-[#253E28]/35 select-none"
                >
                  ×
                </span>
                <img
                  src={BRAND_ASSETS.pishgamanLogo}
                  alt="لوگوی رسمی پیشگامان سلامت"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </div>
            </div>

            {/* Navigation mirror */}
            <div className="md:col-span-3 flex flex-col gap-3 text-sm">
              <p className="text-xs font-semibold text-[#FFFBE7]/45 mb-1">دسترسی سریع</p>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={resolveNavHref(link, 'home')}
                  className="text-[#FFFBE7]/78 hover:text-[#FF5A36] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Editable contact placeholders */}
            <div className="md:col-span-4 flex flex-col gap-3 text-sm">
              <p className="text-xs font-semibold text-[#FFFBE7]/45 mb-1">
                اطلاعات تماس (قابل ویرایش)
              </p>
              <span className="text-[#FFFBE7]/70">{CONTACT_PLACEHOLDERS.website}</span>
              <span className="text-[#FFFBE7]/70">{CONTACT_PLACEHOLDERS.email}</span>
              <span className="text-[#FFFBE7]/70">{CONTACT_PLACEHOLDERS.social}</span>
              <span className="text-[#FFFBE7]/70">{CONTACT_PLACEHOLDERS.contact}</span>
            </div>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FFFBE7]/45">
            <span>© {new Date().getFullYear()} EMERGENCE — همکاری مشترک جرقه و پیشگامان سلامت</span>
            <span>تمام محتوا و جایگاه‌های اطلاعاتی قابل ویرایش هستند.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
