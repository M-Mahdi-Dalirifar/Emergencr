import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import {
  BRAND_ASSETS,
  HERO_COPY,
  NAV_LINKS,
  resolveNavHref,
  type PageKey,
} from '../data/programData';

interface NavbarProps {
  onRegisterClick: () => void;
  currentPage?: PageKey;
}

export function Navbar({ onRegisterClick, currentPage = 'home' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const homeHref = currentPage === 'home' ? '#top' : './#top';

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFFBE7]/95 backdrop-blur-sm border-b border-[#253E28]/15'
          : 'bg-[#FFFBE7]/85 backdrop-blur-[2px] border-b border-[#253E28]/10'
      }`}
    >
      {/* Top-right navigation area holds the official standalone E symbol */}
      <div
        dir="rtl"
        className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 lg:gap-8 px-5 sm:px-8 lg:px-12"
      >
        {/* Top-right zone: official standalone E symbol */}
        <a
          href={homeHref}
          aria-label="EMERGENCE — بازگشت به بالای صفحه"
          className="inline-flex items-center shrink-0 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A36] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBE7]"
        >
          <img
            src={BRAND_ASSETS.emergenceSymbolE}
            alt="EMERGENCE"
            className="h-9 w-auto object-contain select-none"
          />
        </a>

        {/* Center zone: ordered RTL Persian navigation links */}
        <nav
          aria-label="منوی اصلی"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#253E28]/80"
        >
          {NAV_LINKS.map((link) => {
            const href = resolveNavHref(link, currentPage);
            const isActive = Boolean(link.pageKey && link.pageKey === currentPage);

            return (
              <a
                key={link.label}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#FF5A36] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1679C5] ${
                  isActive
                    ? 'text-[#253E28] font-bold after:w-full'
                    : 'hover:text-[#253E28] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Left zone (RTL end): primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs font-bold text-[#FFFBE7] hover:bg-[#253E28] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#253E28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBE7]"
          >
            {HERO_COPY.primaryCta}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#253E28]/20 text-[#253E28] hover:border-[#FF5A36] hover:text-[#FF5A36] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu (exact same order and links) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#253E28]/12 bg-[#FFFBE7]">
          <nav
            aria-label="منوی موبایل"
            className="flex flex-col px-5 py-4 divide-y divide-[#253E28]/10"
          >
            {NAV_LINKS.map((link) => {
              const href = resolveNavHref(link, currentPage);
              const isActive = Boolean(link.pageKey && link.pageKey === currentPage);

              return (
                <a
                  key={link.label}
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3.5 text-sm transition-colors ${
                    isActive
                      ? 'font-bold text-[#FF5A36]'
                      : 'font-medium text-[#253E28] hover:text-[#FF5A36]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRegisterClick();
                }}
                className="w-full rounded-full bg-[#FF5A36] px-5 py-3 text-sm font-bold text-[#FFFBE7] hover:bg-[#253E28] transition-colors cursor-pointer"
              >
                {HERO_COPY.primaryCta}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
