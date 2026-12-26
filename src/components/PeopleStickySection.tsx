import { User } from 'lucide-react';
import type { PersonProfile } from '../data/programData';
import { useScrollSlideshow } from '../hooks/useScrollSlideshow';

interface PeopleStickySectionProps {
  id: string;
  sectionTitle: 'مدرسان' | 'منتورها';
  sectionKicker: string;
  profiles: PersonProfile[];
  variant: 'instructor' | 'mentor';
}

/**
 * بازطراحی کامل اسلایدشوی مدرسان و منتورها (حرکت افقی نرم با اسکرول طبیعی)
 * - اسلایدها به‌صورت افقی جابه‌جا می‌شوند.
 * - لیست/رودمپ شلوغ پایین کاملاً حذف شده است.
 * - هر اسلاید فقط شامل تصویر، نام، عنوان تخصص و فعالیت‌ها/معرفی کوتاه است.
 */
export function PeopleStickySection({
  id,
  sectionTitle,
  sectionKicker,
  profiles,
  variant,
}: PeopleStickySectionProps) {
  const total = profiles.length;
  const { containerRef, activeIndex, progress } = useScrollSlideshow({
    totalSlides: total,
  });

  const isMentor = variant === 'mentor';
  const progressPct = Math.round(Math.max(progress, (activeIndex + 1) / total) * 100);

  // Smooth continuous horizontal displacement (in LTR coordinates so slides glide cleanly horizontally)
  const translateXPercent = -progress * Math.max(0, total - 1) * 100;

  const sectionBg = isMentor
    ? 'bg-[#253E28] text-[#FFFBE7] border-b border-[#FFFBE7]/12'
    : 'bg-[#f7f2da] text-[#253E28] border-b border-[#253E28]/15';

  const dividerColor = isMentor ? 'border-[#FFFBE7]/15' : 'border-[#253E28]/15';
  const accentText = isMentor ? 'text-[#5cb5f7]' : 'text-[#FF5A36]';
  const accentBg = isMentor ? 'bg-[#1679C5]' : 'bg-[#FF5A36]';

  return (
    <section
      id={id}
      ref={containerRef}
      aria-label={sectionTitle}
      className={`relative w-full ${sectionBg} min-h-[300vh]`}
    >
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden flex flex-col">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 pt-10 pb-6 shrink-0">
          {/* Clean minimal header bar */}
          <div className={`flex items-end justify-between gap-4 pb-5 border-b ${dividerColor}`}>
            <div>
              <p className={`text-xs font-semibold tracking-wider ${accentText}`}>
                {sectionKicker}
              </p>
              <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold leading-tight">
                {sectionTitle}
              </h2>
            </div>

            <div
              dir="ltr"
              className="font-en-display text-sm sm:text-base font-bold tabular-nums-fa shrink-0"
            >
              <span className={accentText}>0{activeIndex + 1}</span>
              <span
                className={
                  isMentor
                    ? 'text-[#FFFBE7]/35 font-normal'
                    : 'text-[#253E28]/35 font-normal'
                }
              >
                {' '}/ 0{total}
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal sliding gallery track (driven smoothly by page scroll) */}
        <div className="relative flex-1 min-h-0 overflow-hidden" dir="ltr">
          <div
            className="flex h-full will-change-transform"
            style={{
              width: `${total * 100}%`,
              transform: `translate3d(${translateXPercent / total}%, 0, 0)`,
              transition: 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {profiles.map((person, idx) => (
              <div
                key={person.id}
                dir="rtl"
                className="h-full shrink-0 flex items-center"
                style={{ width: `${100 / total}%` }}
              >
                <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14">
                  <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12 lg:gap-16">
                    {/* Crisp, uncluttered portrait frame */}
                    <div
                      className={`md:col-span-5 flex justify-center ${
                        isMentor
                          ? 'md:order-2 md:justify-end'
                          : 'md:order-1 md:justify-start'
                      }`}
                    >
                      <div
                        className={`relative aspect-[4/5] w-full max-w-[210px] sm:max-w-[280px] lg:max-w-[330px] overflow-hidden border flex flex-col items-center justify-center ${
                          isMentor
                            ? 'border-[#1679C5]/45 bg-[#1d3220]'
                            : 'border-[#253E28]/18 bg-[#FFFBE7]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-1 ${accentBg}`}
                        />
                        {isMentor && (
                          <img
                            src="/src/assets/images/portrait_mentor_placeholder_1798226327405.jpg"
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 h-full w-full object-cover opacity-30"
                          />
                        )}
                        <div className="relative z-10 flex flex-col items-center gap-3 text-center px-6">
                          <div
                            className={`flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center border border-dashed ${
                              isMentor
                                ? 'border-[#5cb5f7]/65 bg-[#253E28]/70 text-[#5cb5f7]'
                                : 'border-[#FF5A36]/55 bg-[#f7f2da]/75 text-[#FF5A36]'
                            }`}
                          >
                            <User className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.5]" />
                          </div>
                          <span
                            className={`text-xs ${
                              isMentor ? 'text-[#FFFBE7]/70' : 'text-[#253E28]/58'
                            }`}
                          >
                            محل تصویر {person.roleTitle} {idx + 1}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Clean, calm, generous profile typography */}
                    <div
                      className={`md:col-span-7 flex flex-col items-start gap-4 text-right ${
                        isMentor ? 'md:order-1' : 'md:order-2'
                      }`}
                    >
                      <span className={`text-xs font-bold tracking-wide ${accentText}`}>
                        {person.roleTitle}
                      </span>

                      <h3 className="text-[clamp(1.6rem,3.2vw,2.65rem)] font-black leading-[1.3] [text-wrap:balance]">
                        {person.fullName}
                      </h3>

                      <p
                        className={`text-sm sm:text-base lg:text-lg font-semibold ${
                          isMentor ? 'text-[#FFFBE7]/82' : 'text-[#253E28]/78'
                        }`}
                      >
                        {person.professionalTitle}
                      </p>

                      <p
                        className={`mt-2 pt-4 border-t w-full max-w-[56ch] text-sm sm:text-[15px] leading-[1.95] ${dividerColor} ${
                          isMentor ? 'text-[#FFFBE7]/78' : 'text-[#253E28]/76'
                        }`}
                      >
                        {person.bio} {person.experience}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ultra-clean hairline horizontal progress bar */}
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-14 pb-8 pt-4 shrink-0" aria-hidden="true">
          <div
            className={`h-[2px] w-full overflow-hidden ${
              isMentor ? 'bg-[#FFFBE7]/15' : 'bg-[#253E28]/15'
            }`}
          >
            <div
              className={`h-full transition-all duration-150 ${accentBg}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
