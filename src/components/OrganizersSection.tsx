import { BRAND_ASSETS } from '../data/programData';

/**
 * D. Organizers Section (همکاری مشترک)
 * استفاده از لوگوهای رسمی بارگذاری‌شده جرقه و پیشگامان سلامت با هویت بصری متمایز و خلوت
 */
export function OrganizersSection() {
  return (
    <section
      id="organizers"
      aria-label="برگزارکنندگان برنامه"
      className="w-full bg-[#f7f2da] border-b border-[#253E28]/15 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 sm:mb-12 text-center">
          <h2 className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-extrabold text-[#253E28]">
            برگزارکنندگان
          </h2>
        </div>

        <div
          dir="ltr"
          className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-8 md:gap-10"
        >
          {/* Jaraghe Official Logo */}
          <div className="flex flex-col items-center justify-center border border-[#FF5A36]/35 bg-[#FFFBE7]/80 px-10 py-10 sm:py-12 min-h-[180px] transition-colors duration-200 hover:border-[#FF5A36]">
            <img
              src={BRAND_ASSETS.jaragheLogo}
              alt="لوگوی رسمی جرقه"
              className="h-24 sm:h-28 w-auto object-contain select-none"
            />
          </div>

          {/* Editorial connector */}
          <div
            aria-hidden="true"
            className="flex items-center justify-center font-en-display text-3xl sm:text-4xl font-light text-[#253E28]/40 select-none"
          >
            ×
          </div>

          {/* Pishgaman Salamat Official Logo */}
          <div className="flex flex-col items-center justify-center border border-[#1679C5]/35 bg-[#FFFBE7]/80 px-10 py-10 sm:py-12 min-h-[180px] transition-colors duration-200 hover:border-[#1679C5]">
            <img
              src={BRAND_ASSETS.pishgamanLogo}
              alt="لوگوی رسمی پیشگامان سلامت"
              className="h-24 sm:h-28 w-auto object-contain select-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
