import {
  ArrowDown,
  Brain,
  Layers,
  Megaphone,
  Presentation,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ROADMAP_WEEKS, type RoadmapWeek } from '../data/programData';
import { useScrollSlideshow } from '../hooks/useScrollSlideshow';
import week1Img from '../assets/images/week1_mindset_abstract_1798296361016.jpg';
import week2Img from '../assets/images/week2_discovery_network_1798296359783.jpg';
import week3Img from '../assets/images/week3_validation_biosensor_1798296361601.jpg';
import week4Img from '../assets/images/week4_mvp_prototype_1798270416073.jpg';
import week5Img from '../assets/images/week5_business_finance_1798270416343.jpg';
import week6Img from '../assets/images/week6_market_architecture_1798296361306.jpg';
import week7Img from '../assets/images/week7_pitch_stage_1798270434544.jpg';
import week8Img from '../assets/images/week8_next_chapter_1798270436552.jpg';

const WEEK_BACKGROUNDS: Record<number, string> = {
  1: week1Img,
  2: week2Img,
  3: week3Img,
  4: week4Img,
  5: week5Img,
  6: week6Img,
  7: week7Img,
  8: week8Img,
};

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

function toPersianTwoDigit(num: number): string {
  const padded = String(num).padStart(2, '0');
  return padded.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

function WeekIcon({ type }: { type: RoadmapWeek['icon'] }) {
  const cls = 'h-5 w-5 text-[#E65E32]';
  switch (type) {
    case 'mindset':
      return <Brain className={cls} strokeWidth={1.75} />;
    case 'team':
      return <Users className={cls} strokeWidth={1.75} />;
    case 'validation':
      return <ShieldCheck className={cls} strokeWidth={1.75} />;
    case 'mvp':
      return <Layers className={cls} strokeWidth={1.75} />;
    case 'business':
      return <TrendingUp className={cls} strokeWidth={1.75} />;
    case 'market':
      return <Megaphone className={cls} strokeWidth={1.75} />;
    case 'pitch':
      return <Presentation className={cls} strokeWidth={1.75} />;
    case 'launch':
      return <Rocket className={cls} strokeWidth={1.75} />;
  }
}

/**
 * اسلایدر عمودی مسیر هشت‌هفته‌ای (اسکرول + کلیک همگام)
 * پس‌زمینه سبز تیره لجنی (#18291F تا #122118) با گرید محو، ناوبری عمودی راست،
 * تصویر پس‌زمینه شبه‌واقعی اختصاصی و کم‌رنگ با کراس‌فید نرم در سمت چپ و محتوای کاملاً داینامیک.
 */
export function RoadmapSection() {
  const total = ROADMAP_WEEKS.length;
  const { containerRef, activeIndex, progress, scrollToSlide } = useScrollSlideshow({
    totalSlides: total,
  });

  const activeWeek = ROADMAP_WEEKS[activeIndex] ?? ROADMAP_WEEKS[0];
  const activeRatio = Math.max(progress, (activeIndex + 1) / total);
  const progressPct = Math.min(100, Math.round(activeRatio * 100));
  const railFillPct = total > 1 ? Math.round((activeIndex / (total - 1)) * 100) : 0;

  return (
    <section
      id="roadmap"
      ref={containerRef}
      aria-label="مسیر هشت‌هفته‌ای برنامه"
      className="scroll-mt-16 relative w-full bg-gradient-to-b from-[#18291F] via-[#15251B] to-[#122118] text-[#FFFBE7] border-b border-[#FFFBE7]/10 min-h-[520vh]"
    >
      <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden flex flex-col">
        {/* Subtle faded checkered grid across the moss-green canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,251,231,0.036) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,251,231,0.036) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage:
              'radial-gradient(ellipse at 50% 50%, black 48%, rgba(0,0,0,0.4) 85%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at 50% 50%, black 48%, rgba(0,0,0,0.4) 85%, transparent 100%)',
          }}
        />

        {/* Dynamic per-week semi-realistic editorial background layer (visual LEFT, smooth crossfade) */}
        <div
          aria-hidden="true"
          dir="ltr"
          className="pointer-events-none select-none absolute inset-y-0 left-0 w-full sm:w-[72%] lg:w-[58%] overflow-hidden z-0"
          style={{
            maskImage: 'linear-gradient(to right, black 0%, black 44%, transparent 98%)',
            WebkitMaskImage: 'linear-gradient(to right, black 0%, black 44%, transparent 98%)',
          }}
        >
          {ROADMAP_WEEKS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            const bgSrc = WEEK_BACKGROUNDS[item.week];
            if (!bgSrc) return null;

            return (
              <img
                key={item.week}
                src={bgSrc}
                alt=""
                draggable={false}
                className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out mix-blend-lighten saturate-[0.72] contrast-[0.95] ${
                  isCurrent
                    ? 'opacity-[0.24] sm:opacity-[0.30] lg:opacity-[0.36] scale-100'
                    : 'opacity-0 scale-[1.04]'
                }`}
              />
            );
          })}

          {/* Gentle vertical & moss-green tonal veil so typography remains effortlessly readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#18291F]/80 via-transparent to-[#122118]/85" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#15251B]/95 via-[#15251B]/45 to-transparent" />
        </div>

        {/* Soft ambient warm glow subtly echoing the active visual */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[#E65E32]/[0.06] blur-[100px] z-0"
        />

        {/* Main inner stage */}
        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-14 flex flex-col h-full py-6 sm:py-9 lg:py-11">
          {/* Top header: Title on right (RTL start), 01 / 08 + orange progress line on left (RTL end) */}
          <div className="flex items-center justify-between gap-6 pb-5 border-b border-[#FFFBE7]/12 shrink-0">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#FFFBE7]">
              مسیر هشت‌هفته‌ای
            </h2>

            <div dir="ltr" className="flex flex-col items-end gap-2 min-w-[116px] sm:min-w-[148px]">
              <div className="font-en-display text-sm sm:text-base font-bold tabular-nums-fa text-[#FFFBE7]/90 leading-none">
                <span className="text-[#E65E32]">
                  {String(activeWeek.week).padStart(2, '0')}
                </span>
                <span className="text-[#FFFBE7]/35 font-normal">
                  {' '}
                  / {String(total).padStart(2, '0')}
                </span>
              </div>
              <div className="h-[2.5px] w-full rounded-full bg-[#FFFBE7]/14 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#E65E32] transition-all duration-300 ease-out"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Center layout: Right vertical rail (desktop) + Centered dynamic slide stage */}
          <div className="relative flex-1 min-h-0 flex items-center py-6 sm:py-8">
            <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
              {/* Desktop right-side vertical navigation rail (01..08) */}
              <nav
                aria-label="ناوبری هفته‌های برنامه"
                className="hidden lg:flex lg:col-span-3 flex-col items-start justify-center"
              >
                <div className="relative flex flex-col gap-5 pr-1">
                  {/* Continuous vertical connecting line */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[9px] top-3 bottom-3 w-[1.5px] bg-[#FFFBE7]/14"
                  />
                  {/* Active orange progress fill along vertical rail */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-[9px] top-3 w-[1.5px] bg-[#E65E32] transition-all duration-500 ease-out"
                    style={{ height: `calc((100% - 1.5rem) * ${railFillPct / 100})` }}
                  />

                  {ROADMAP_WEEKS.map((w, idx) => {
                    const isCurrent = idx === activeIndex;
                    const isPassed = idx < activeIndex;
                    const persianNum = toPersianTwoDigit(w.week);

                    return (
                      <button
                        key={w.week}
                        type="button"
                        onClick={() => scrollToSlide(idx)}
                        aria-current={isCurrent ? 'step' : undefined}
                        aria-label={`رفتن به ${w.weekLabel}: ${w.title}`}
                        className="group relative flex items-center gap-3.5 text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E65E32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#15251B] rounded-full py-0.5 pl-3"
                      >
                        {/* Glowing node dot */}
                        <span
                          aria-hidden="true"
                          className={`relative z-10 inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                            isCurrent
                              ? 'h-3 w-3 bg-[#E65E32] shadow-[0_0_0_5px_rgba(230,94,50,0.22),0_0_16px_rgba(230,94,50,0.7)]'
                              : isPassed
                              ? 'h-2.5 w-2.5 bg-[#E65E32]/75 mx-[1px]'
                              : 'h-2 w-2 bg-[#FFFBE7]/28 group-hover:bg-[#FFFBE7]/65 mx-[2px]'
                          }`}
                        />

                        {/* Active label: «۰۱ هفته ۱» vs subtle inactive number */}
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-2 rounded-full border border-[#E65E32]/35 bg-[#E65E32]/12 px-3 py-1 text-xs font-bold text-[#FFFBE7] whitespace-nowrap transition-all duration-300">
                            <span className="text-[#E65E32] tabular-nums-fa">
                              {persianNum}
                            </span>
                            <span>{w.weekLabel}</span>
                          </span>
                        ) : (
                          <span
                            className={`text-xs tabular-nums-fa transition-colors duration-200 ${
                              isPassed
                                ? 'text-[#FFFBE7]/62 group-hover:text-[#FFFBE7]'
                                : 'text-[#FFFBE7]/34 group-hover:text-[#FFFBE7]/78'
                            }`}
                          >
                            {persianNum}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </nav>

              {/* Dynamic Center Slide Viewport */}
              <div className="lg:col-span-9 relative min-h-[290px] sm:min-h-[320px] lg:min-h-[380px]">
                {ROADMAP_WEEKS.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  const isPast = idx < activeIndex;
                  const translateY = isCurrent ? '0%' : isPast ? '-24%' : '24%';
                  const hasTags = Boolean(item.focusPoints && item.focusPoints.length > 0);

                  return (
                    <article
                      key={item.week}
                      aria-hidden={!isCurrent}
                      className="absolute inset-0 flex flex-col justify-center items-start gap-4 sm:gap-5 lg:gap-6 transition-all duration-500 ease-out"
                      style={{
                        transform: `translate3d(0, ${translateY}, 0)`,
                        opacity: isCurrent ? 1 : 0,
                        pointerEvents: isCurrent ? 'auto' : 'none',
                      }}
                    >
                      {/* Top capsule row: orange «هفته X» pill + dynamic icon + optional eval badge */}
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center rounded-full border border-[#E65E32]/45 bg-[#E65E32]/16 px-3.5 py-1 text-xs sm:text-[13px] font-bold text-[#ff8b66] leading-none whitespace-nowrap">
                          {item.weekLabel}
                        </span>

                        <span
                          aria-hidden="true"
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E65E32]/30 bg-[#1f3427]/85"
                        >
                          <WeekIcon type={item.icon} />
                        </span>

                        {item.evaluation && (
                          <span className="inline-flex items-center rounded-full border border-[#FFFBE7]/18 bg-[#22382a]/70 px-3 py-1 text-[11px] sm:text-xs font-medium text-[#FFFBE7]/82 whitespace-nowrap">
                            {item.evaluation.label}
                          </span>
                        )}
                      </div>

                      {/* Dynamic week headline */}
                      <h3 className="text-[clamp(1.75rem,3.6vw,3.15rem)] font-black leading-[1.28] text-[#FFFBE7] [text-wrap:balance] max-w-2xl">
                        {item.title}
                      </h3>

                      {/* Dynamic week description */}
                      <p className="text-[15px] sm:text-lg lg:text-[1.18rem] leading-[1.95] text-[#FFFBE7]/82 max-w-[54ch]">
                        {item.description}
                      </p>

                      {/* Dynamic pill keywords — auto-hidden when empty or undefined */}
                      {hasTags && (
                        <div className="pt-2 flex flex-wrap items-center gap-2.5 max-w-xl">
                          {item.focusPoints!.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center rounded-full border border-[#FFFBE7]/14 bg-[#203628]/75 px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-[#FFFBE7]/82 backdrop-blur-[2px]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom bar: Touch-friendly mobile indicators + «اسکرول عمودی ↓» cue on bottom right */}
          <div className="pt-4 border-t border-[#FFFBE7]/10 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Scroll guide on bottom-right (RTL start) */}
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex < total - 1 ? activeIndex + 1 : 0)}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#FFFBE7]/14 bg-[#1c3024]/70 px-4 py-2 text-xs font-medium text-[#FFFBE7]/78 hover:border-[#E65E32]/45 hover:text-[#FFFBE7] transition-colors cursor-pointer"
            >
              <span>اسکرول عمودی</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#E65E32]" strokeWidth={2.2} />
            </button>

            {/* Compact mobile/tablet clickable week indicators */}
            <nav
              aria-label="انتخاب هفته در موبایل"
              className="flex lg:hidden flex-wrap items-center gap-1.5"
            >
              {ROADMAP_WEEKS.map((w, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={w.week}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    aria-label={`${w.weekLabel}: ${w.title}`}
                    className={`inline-flex h-8 min-w-[32px] items-center justify-center rounded-full px-2 text-[11px] font-bold tabular-nums-fa transition-all cursor-pointer ${
                      isCurrent
                        ? 'bg-[#E65E32] text-[#FFFBE7] shadow-[0_0_12px_rgba(230,94,50,0.45)]'
                        : 'border border-[#FFFBE7]/16 bg-[#1e3226]/70 text-[#FFFBE7]/65 hover:border-[#E65E32]/40'
                    }`}
                  >
                    {toPersianTwoDigit(w.week)}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
