import { useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, User } from 'lucide-react';
import mentorPortraitBg from '../assets/images/portrait_mentor_placeholder_1798226327405.jpg';
import type { PersonProfile } from '../data/programData';

interface PeopleStickySectionProps {
  id: string;
  sectionTitle: string;
  sectionKicker: string;
  profiles: PersonProfile[];
}

function formatTwoDigits(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * سکشن واحد «همراهان» — کاروسل افقی با کنترل دکمه‌ای (بدون قفل اسکرول)
 * - کاربر با اسکرول عادی عمودی به‌راحتی از روی این سکشن عبور می‌کند.
 * - جابه‌جایی بین اسلایدهای مدرسان و منتورها با دکمه‌های قبلی/بعدی، تب‌ها و نقاط ناوبری انجام می‌شود.
 */
export function PeopleStickySection({
  id,
  sectionTitle,
  sectionKicker,
  profiles,
}: PeopleStickySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = profiles.length;

  const firstInstructorIdx = profiles.findIndex((p) => p.roleTitle === 'مدرس');
  const firstMentorIdx = profiles.findIndex((p) => p.roleTitle === 'منتور');
  const activeProfile = profiles[activeIndex] ?? profiles[0];
  const isMentorActive = activeProfile?.roleTitle === 'منتور';

  const progressPct = total > 0 ? Math.round(((activeIndex + 1) / total) * 100) : 0;

  const goTo = (index: number) => {
    if (total === 0) return;
    const normalized = ((index % total) + total) % total;
    setActiveIndex(normalized);
  };

  const handlePrev = () => goTo(activeIndex - 1);
  const handleNext = () => goTo(activeIndex + 1);

  const handleKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    // In RTL reading order, ArrowLeft advances to the next slide and ArrowRight returns to the previous slide
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handlePrev();
    }
  };

  if (total === 0) return null;

  return (
    <section
      id={id}
      aria-label={sectionTitle}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="scroll-mt-16 relative w-full bg-[#f7f2da] text-[#253E28] border-b border-[#253E28]/15 py-16 sm:py-20 lg:py-24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1679C5]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-14">
        {/* Clean minimal header bar with synced role jump tabs and counter */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#253E28]/15">
          <div>
            <p
              className={`text-xs font-semibold tracking-wider transition-colors duration-300 ${
                isMentorActive ? 'text-[#1679C5]' : 'text-[#FF5A36]'
              }`}
            >
              {sectionKicker}
            </p>
            <h2 className="mt-1.5 text-[clamp(1.6rem,2.8vw,2.25rem)] font-extrabold leading-tight text-[#253E28]">
              {sectionTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5 shrink-0">
            {firstInstructorIdx >= 0 && firstMentorIdx >= 0 && (
              <div
                role="tablist"
                aria-label="گروه‌های همراهان"
                className="inline-flex items-center border border-[#253E28]/15 bg-[#FFFBE7]/85 p-1 text-xs font-bold"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={!isMentorActive}
                  onClick={() => goTo(firstInstructorIdx)}
                  className={`px-3 sm:px-3.5 py-1.5 transition-colors cursor-pointer ${
                    !isMentorActive
                      ? 'bg-[#FF5A36] text-[#FFFBE7]'
                      : 'text-[#253E28]/70 hover:text-[#253E28]'
                  }`}
                >
                  مدرسان
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isMentorActive}
                  onClick={() => goTo(firstMentorIdx)}
                  className={`px-3 sm:px-3.5 py-1.5 transition-colors cursor-pointer ${
                    isMentorActive
                      ? 'bg-[#1679C5] text-[#FFFBE7]'
                      : 'text-[#253E28]/70 hover:text-[#253E28]'
                  }`}
                >
                  منتورها
                </button>
              </div>
            )}

            <div
              dir="ltr"
              className="font-en-display text-sm sm:text-base font-bold tabular-nums-fa shrink-0"
            >
              <span className={isMentorActive ? 'text-[#1679C5]' : 'text-[#FF5A36]'}>
                {formatTwoDigits(activeIndex + 1)}
              </span>
              <span className="text-[#253E28]/35 font-normal">
                {' '}/ {formatTwoDigits(total)}
              </span>
            </div>

            {/* Clear previous / next carousel buttons (RTL: right arrow = prev, left arrow = next) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="اسلاید قبلی همراهان"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#253E28]/25 bg-[#FFFBE7] text-[#253E28] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f2da] ${
                  isMentorActive
                    ? 'hover:border-[#1679C5] hover:bg-[#1679C5] hover:text-[#FFFBE7] focus-visible:ring-[#1679C5]'
                    : 'hover:border-[#FF5A36] hover:bg-[#FF5A36] hover:text-[#FFFBE7] focus-visible:ring-[#FF5A36]'
                }`}
              >
                <ChevronRight className="h-5 w-5" strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="اسلاید بعدی همراهان"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#253E28]/25 bg-[#FFFBE7] text-[#253E28] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f7f2da] ${
                  isMentorActive
                    ? 'hover:border-[#1679C5] hover:bg-[#1679C5] hover:text-[#FFFBE7] focus-visible:ring-[#1679C5]'
                    : 'hover:border-[#FF5A36] hover:bg-[#FF5A36] hover:text-[#FFFBE7] focus-visible:ring-[#FF5A36]'
                }`}
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal carousel viewport (button / dot controlled, zero scroll-jacking) */}
        <div
          className="relative overflow-hidden py-10 sm:py-12 lg:py-14"
          dir="ltr"
          aria-live="polite"
        >
          <div
            className="flex transition-transform duration-500 ease-out will-change-transform"
            style={{
              width: `${total * 100}%`,
              transform: `translate3d(-${(activeIndex * 100) / total}%, 0, 0)`,
            }}
          >
            {profiles.map((person, idx) => {
              const isMentor = person.roleTitle === 'منتور';
              const isCurrent = idx === activeIndex;
              const accentBg = isMentor ? 'bg-[#1679C5]' : 'bg-[#FF5A36]';
              const roleIndex = isMentor
                ? idx - Math.max(0, firstMentorIdx) + 1
                : idx + 1;

              return (
                <div
                  key={person.id}
                  dir="rtl"
                  aria-hidden={!isCurrent}
                  className="shrink-0 flex items-center px-1"
                  style={{ width: `${100 / total}%` }}
                >
                  <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center gap-8 md:gap-12 lg:gap-16">
                    {/* Crisp, uncluttered portrait frame */}
                    <div
                      className={`md:col-span-5 flex justify-center ${
                        isMentor
                          ? 'md:order-2 md:justify-end'
                          : 'md:order-1 md:justify-start'
                      }`}
                    >
                      <div
                        className={`relative aspect-[4/5] w-full max-w-[230px] sm:max-w-[280px] lg:max-w-[330px] overflow-hidden border flex flex-col items-center justify-center ${
                          isMentor
                            ? 'border-[#1679C5]/40 bg-[#1d3220]'
                            : 'border-[#253E28]/18 bg-[#FFFBE7]'
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className={`absolute inset-x-0 top-0 h-1 ${accentBg}`}
                        />
                        {isMentor && (
                          <img
                            src={mentorPortraitBg}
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
                                ? 'border-[#5cb5f7]/65 bg-[#253E28]/75 text-[#5cb5f7]'
                                : 'border-[#FF5A36]/55 bg-[#f7f2da]/75 text-[#FF5A36]'
                            }`}
                          >
                            <User className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.5]" />
                          </div>
                          <span
                            className={`text-xs ${
                              isMentor ? 'text-[#FFFBE7]/75' : 'text-[#253E28]/60'
                            }`}
                          >
                            محل تصویر {person.roleTitle} {roleIndex}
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
                      <span
                        className={`inline-flex items-center border px-3 py-1 text-xs font-bold tracking-wide ${
                          isMentor
                            ? 'border-[#1679C5]/30 bg-[#1679C5]/10 text-[#1679C5]'
                            : 'border-[#FF5A36]/30 bg-[#FF5A36]/10 text-[#FF5A36]'
                        }`}
                      >
                        {person.roleTitle}
                      </span>

                      <h3 className="text-[clamp(1.6rem,3.2vw,2.65rem)] font-black leading-[1.3] text-[#253E28] [text-wrap:balance]">
                        {person.fullName}
                      </h3>

                      <p className="text-sm sm:text-base lg:text-lg font-semibold text-[#253E28]/82">
                        {person.professionalTitle}
                      </p>

                      <p className="mt-2 pt-4 border-t border-[#253E28]/15 w-full max-w-[56ch] text-sm sm:text-[15px] leading-[1.95] text-[#253E28]/78">
                        {person.bio} {person.experience}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Hairline progress rail + bottom nav cue & clickable dots */}
        <div className="pt-4 border-t border-[#253E28]/10">
          <div className="h-[2px] w-full overflow-hidden bg-[#253E28]/15" aria-hidden="true">
            <div
              className={`h-full transition-all duration-300 ${
                isMentorActive ? 'bg-[#1679C5]' : 'bg-[#FF5A36]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#253E28]/70 hover:text-[#253E28] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
              <span>قبلی</span>
            </button>

            <div className="flex items-center justify-center gap-2">
              {profiles.map((person, idx) => {
                const isCurrent = idx === activeIndex;
                const isMentor = person.roleTitle === 'منتور';
                return (
                  <button
                    key={person.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`نمایش ${person.roleTitle}: ${person.fullName}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isCurrent
                        ? `w-6 ${isMentor ? 'bg-[#1679C5]' : 'bg-[#FF5A36]'}`
                        : 'w-2 bg-[#253E28]/20 hover:bg-[#253E28]/45'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#253E28]/70 hover:text-[#253E28] transition-colors cursor-pointer"
            >
              <span>بعدی</span>
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
