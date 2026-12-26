import { useState } from 'react';
import { ArrowRight, Building2, User } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { RegistrationModal } from './components/RegistrationModal';
import {
  BRAND_ASSETS,
  CONTACT_PLACEHOLDERS,
  CONTRIBUTORS_INDIVIDUALS,
  CONTRIBUTORS_ORGANIZATIONS,
  HERO_COPY,
  NAV_LINKS,
  REGISTRATION_URL,
  resolveNavHref,
} from './data/programData';

export default function ContributorsApp() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleRegisterClick = () => {
    if (REGISTRATION_URL) {
      window.location.href = REGISTRATION_URL;
      return;
    }
    setModalOpen(true);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FFFBE7] text-[#253E28] font-fa-body flex flex-col">
      <Navbar currentPage="contributors" onRegisterClick={handleRegisterClick} />

      <main className="flex-1">
        {/* Editorial header banner */}
        <section className="relative overflow-hidden bg-[#FFFBE7] paper-grain border-b border-[#253E28]/15 py-16 sm:py-22 lg:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 medical-grid opacity-45"
            style={{
              maskImage:
                'radial-gradient(ellipse 88% 82% at 50% 45%, rgba(0,0,0,0.4) 0%, black 80%, rgba(0,0,0,0.4) 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 88% 82% at 50% 45%, rgba(0,0,0,0.4) 0%, black 80%, rgba(0,0,0,0.4) 100%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <a
              href="./"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#253E28]/70 hover:text-[#FF5A36] transition-colors mb-8"
            >
              <ArrowRight className="h-4 w-4" />
              <span>بازگشت به صفحه اصلی</span>
            </a>

            <div className="max-w-3xl">
              <p
                dir="ltr"
                className="font-en-display text-xs sm:text-sm font-bold tracking-[0.14em] text-[#FF5A36] text-right"
              >
                EMERGENCE · CONTRIBUTORS
              </p>
              <h1 className="mt-3 text-[clamp(2rem,4vw,3.35rem)] font-black leading-[1.25] text-[#253E28] [text-wrap:balance]">
                مشارکت‌کنندگان
              </h1>
              <p className="mt-5 text-[15px] sm:text-base lg:text-lg leading-[1.95] text-[#253E28]/80 max-w-[62ch]">
                شکل‌گیری{' '}
                <span dir="ltr" className="font-en-display font-bold text-[#253E28]">
                  EMERGENCE
                </span>{' '}
                حاصل همراهی و تلاش جمعی افراد متخصص، تیم‌های اجرایی و مجموعه‌های هم‌فکر در
                اکوسیستم سلامت و کارآفرینی است. در این صفحه با همکاران و سازمان‌های همراه این
                مسیر آشنا می‌شوید.
              </p>
            </div>
          </div>
        </section>

        {/* Section 1: Individual contributors */}
        <section
          id="individual-contributors"
          aria-label="افراد مشارکت‌کننده"
          className="w-full bg-[#f7f2da] border-b border-[#253E28]/15 py-16 sm:py-22 lg:py-28"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#253E28]/15">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FF5A36]">
                  همکاران فردی
                </p>
                <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.45rem)] font-extrabold leading-tight text-[#253E28]">
                  افراد مشارکت‌کننده
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#253E28]/60 tabular-nums-fa">
                {CONTRIBUTORS_INDIVIDUALS.length} جایگاه قابل ویرایش
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CONTRIBUTORS_INDIVIDUALS.map((person, idx) => {
                const accentBorder =
                  person.group === 'product'
                    ? 'border-[#1679C5]/25 hover:border-[#1679C5]/60'
                    : person.group === 'content'
                      ? 'border-[#FF5A36]/25 hover:border-[#FF5A36]/60'
                      : 'border-[#253E28]/20 hover:border-[#253E28]/50';
                const accentColor =
                  person.group === 'product'
                    ? 'text-[#1679C5] bg-[#1679C5]/10 border-[#1679C5]/25'
                    : person.group === 'content'
                      ? 'text-[#FF5A36] bg-[#FF5A36]/10 border-[#FF5A36]/25'
                      : 'text-[#253E28] bg-[#253E28]/[0.07] border-[#253E28]/20';
                const topBar =
                  person.group === 'product'
                    ? 'bg-[#1679C5]'
                    : person.group === 'content'
                      ? 'bg-[#FF5A36]'
                      : 'bg-[#253E28]';

                return (
                  <article
                    key={person.id}
                    className={`relative flex flex-col gap-4 border bg-[#FFFBE7] p-6 sm:p-7 transition-colors duration-200 ${accentBorder}`}
                  >
                    <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] ${topBar}`} />

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center border border-dashed ${accentColor}`}
                        aria-hidden="true"
                      >
                        <User className="h-5 w-5 stroke-[1.6]" />
                      </span>
                      <span
                        dir="ltr"
                        className="font-en-display text-xs font-bold tabular-nums-fa text-[#253E28]/35"
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="text-lg font-extrabold leading-snug text-[#253E28]">
                        {person.fullName}
                      </h3>
                      <p className="text-xs sm:text-[13px] font-bold text-[#1679C5]">
                        {person.role}
                      </p>
                    </div>

                    <p className="mt-auto pt-4 border-t border-[#253E28]/12 text-sm leading-[1.9] text-[#253E28]/78">
                      {person.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 2: Organizations, partners, and supporting teams */}
        <section
          id="partner-organizations"
          aria-label="مجموعه‌ها، سازمان‌ها و تیم‌های همراه"
          className="w-full bg-[#FFFBE7] border-b border-[#253E28]/15 py-16 sm:py-22 lg:py-28"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#253E28]/15">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#1679C5]">
                  همکاری سازمانی و تیمی
                </p>
                <h2 className="mt-2 text-[clamp(1.6rem,3vw,2.45rem)] font-extrabold leading-tight text-[#253E28]">
                  مجموعه‌ها، سازمان‌ها و تیم‌های همراه
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#253E28]/60 tabular-nums-fa">
                {CONTRIBUTORS_ORGANIZATIONS.length} مجموعه
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {CONTRIBUTORS_ORGANIZATIONS.map((org) => {
                const isOrange = org.accent === 'orange';
                const isBlue = org.accent === 'blue';

                const cardBorder = isOrange
                  ? 'border-[#FF5A36]/35 hover:border-[#FF5A36]'
                  : isBlue
                    ? 'border-[#1679C5]/35 hover:border-[#1679C5]'
                    : 'border-[#253E28]/20 hover:border-[#253E28]/45';
                const badgeStyle = isOrange
                  ? 'border-[#FF5A36]/25 bg-[#FF5A36]/10 text-[#FF5A36]'
                  : isBlue
                    ? 'border-[#1679C5]/25 bg-[#1679C5]/10 text-[#1679C5]'
                    : 'border-[#253E28]/20 bg-[#253E28]/[0.06] text-[#253E28]/80';

                return (
                  <article
                    key={org.id}
                    className={`flex flex-col sm:flex-row gap-6 border bg-[#f7f2da]/60 p-6 sm:p-8 transition-colors duration-200 ${cardBorder}`}
                  >
                    {/* Dedicated logo frame */}
                    <div className="sm:w-40 shrink-0 flex items-center justify-center border border-[#253E28]/14 bg-[#FFFBE7] p-5 min-h-[120px]">
                      {org.logoSrc ? (
                        <img
                          src={org.logoSrc}
                          alt={org.logoAlt ?? org.name}
                          className="max-h-20 w-auto object-contain select-none"
                        />
                      ) : (
                        <div className="flex flex-col items-center gap-2 text-center text-[#253E28]/45">
                          <Building2 className="h-7 w-7 stroke-[1.4]" />
                          <span className="text-[11px] font-medium">جایگاه لوگو</span>
                        </div>
                      )}
                    </div>

                    {/* Organization details */}
                    <div className="flex flex-col items-start gap-3 flex-1 min-w-0">
                      <span
                        className={`inline-flex items-center border px-2.5 py-1 text-[11px] font-bold leading-none ${badgeStyle}`}
                      >
                        {org.collaborationType}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#253E28] leading-snug">
                        {org.name}
                      </h3>
                      <p className="text-sm leading-[1.9] text-[#253E28]/78">
                        {org.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Matching footer */}
      <footer
        id="about-us"
        className="w-full bg-[#1b2f1d] text-[#FFFBE7]/80 border-t border-[#FFFBE7]/12"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFFBE7]/12">
            <div className="md:col-span-5 flex flex-col items-start gap-5">
              <a href="./#top" className="flex items-center gap-3">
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
              </a>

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

            <div className="md:col-span-3 flex flex-col gap-3 text-sm">
              <p className="text-xs font-semibold text-[#FFFBE7]/45 mb-1">دسترسی سریع</p>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={resolveNavHref(link, 'contributors')}
                  className="text-[#FFFBE7]/78 hover:text-[#FF5A36] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </div>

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

      <RegistrationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
