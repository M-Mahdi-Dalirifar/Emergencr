import { Fragment } from 'react';
import {
  ArrowLeft,
  BriefcaseMedical,
  CalendarCheck,
  Clock,
  GraduationCap,
  MonitorPlay,
  Sparkles,
} from 'lucide-react';
import { PROGRAM_FACTS, type ProgramFact } from '../data/programData';

function FactIcon({ type, featured }: { type: ProgramFact['icon']; featured?: boolean }) {
  const iconClass = featured ? 'h-[18px] w-[18px] text-[#FF5A36]' : 'h-[18px] w-[18px]';
  switch (type) {
    case 'duration':
      return <Clock className={iconClass} strokeWidth={1.75} />;
    case 'online':
      return <MonitorPlay className={iconClass} strokeWidth={1.75} />;
    case 'launch':
      return <CalendarCheck className={iconClass} strokeWidth={1.75} />;
    case 'internship':
      return <BriefcaseMedical className={iconClass} strokeWidth={1.75} />;
  }
}

export function ProgramFactsAndAbout() {
  return (
    <>
      {/* B. Four Connected Key Program Fact Cards */}
      <section
        aria-label="شاخص‌های کلیدی برنامه"
        className="relative w-full overflow-hidden bg-[#FFFBE7] border-b border-[#253E28]/12 py-12 sm:py-16 lg:py-20"
      >
        {/* Subtle faded checkered medical grid matching the hero theme */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 medical-grid opacity-55"
          style={{
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-stretch gap-5 lg:gap-0">
            {PROGRAM_FACTS.map((fact, idx) => {
              const isFeatured = Boolean(fact.featured);
              const isBlue = fact.accent === 'blue';

              const cardClasses = isFeatured
                ? 'border-[#FF5A36]/45 bg-gradient-to-b from-[#FFFBE7] via-[#fff6ea] to-[#ffefe0] shadow-[0_12px_34px_-14px_rgba(255,90,54,0.34)] ring-1 ring-[#FF5A36]/15 hover:border-[#FF5A36]/70 hover:shadow-[0_16px_40px_-14px_rgba(255,90,54,0.42)]'
                : 'border-[#253E28]/12 bg-[#FFFBE7]/92 shadow-[0_8px_26px_-14px_rgba(37,62,40,0.14)] hover:border-[#1679C5]/35 hover:shadow-[0_12px_30px_-14px_rgba(22,121,197,0.18)]';

              const badgeClasses = isFeatured
                ? 'bg-[#FF5A36]/12 text-[#FF5A36] border-[#FF5A36]/25'
                : isBlue
                ? 'bg-[#1679C5]/10 text-[#1679C5] border-[#1679C5]/20'
                : 'bg-[#253E28]/[0.07] text-[#253E28]/80 border-[#253E28]/14';

              const iconWrapClasses = isFeatured
                ? 'bg-[#FF5A36]/12 border-[#FF5A36]/25 text-[#FF5A36]'
                : isBlue
                ? 'bg-[#1679C5]/10 border-[#1679C5]/20 text-[#1679C5]'
                : 'bg-[#253E28]/[0.06] border-[#253E28]/14 text-[#253E28]';

              const valueClasses = isFeatured
                ? 'text-[#FF5A36]'
                : isBlue
                ? 'text-[#1679C5]'
                : 'text-[#253E28]';

              return (
                <Fragment key={fact.label}>
                  <article
                    className={`group lg:flex-1 flex flex-col justify-between gap-5 rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${cardClasses}`}
                  >
                    {/* Top row: Pill badge + minimal linear icon */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold leading-none whitespace-nowrap ${badgeClasses}`}
                      >
                        {fact.badge}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${iconWrapClasses}`}
                      >
                        <FactIcon type={fact.icon} featured={isFeatured} />
                      </span>
                    </div>

                    {/* Main metric */}
                    <div className="flex flex-col gap-1.5">
                      <p className="text-xs font-medium text-[#253E28]/60">{fact.label}</p>
                      <div
                        className={`text-[clamp(1.45rem,2.1vw,1.95rem)] font-black leading-snug tabular-nums-fa ${valueClasses}`}
                      >
                        {fact.value}
                      </div>
                    </div>

                    {/* Uniform bottom description */}
                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#253E28]/74">
                      {fact.detail}
                    </p>
                  </article>

                  {/* Delicate pathway connector between cards on desktop (RTL: right -> left) */}
                  {idx < PROGRAM_FACTS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:flex w-8 shrink-0 items-center justify-center"
                    >
                      <div className="flex w-full items-center">
                        <span
                          className={`h-[1.5px] flex-1 ${
                            idx === PROGRAM_FACTS.length - 2
                              ? 'bg-gradient-to-l from-[#1679C5]/35 to-[#FF5A36]/55'
                              : 'bg-[#253E28]/18'
                          }`}
                        />
                        <span
                          className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            idx === PROGRAM_FACTS.length - 2
                              ? 'border-[#FF5A36]/45 bg-[#FFFBE7] text-[#FF5A36]'
                              : 'border-[#253E28]/18 bg-[#FFFBE7] text-[#1679C5]/75'
                          }`}
                        >
                          <ArrowLeft className="h-3 w-3" strokeWidth={2} />
                        </span>
                        <span
                          className={`h-[1.5px] flex-1 ${
                            idx === PROGRAM_FACTS.length - 2
                              ? 'bg-[#FF5A36]/55'
                              : 'bg-[#253E28]/18'
                          }`}
                        />
                      </div>
                    </div>
                  )}
                </Fragment>
              );
            })}
          </div>

          {/* Companion row below the 4 key fact cards: Limited capacity note + 5-person scholarship box */}
          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 items-stretch gap-5">
            {/* Limited capacity & talent selection notice */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl border border-[#253E28]/14 bg-[#FFFBE7]/90 px-6 py-5 shadow-[0_6px_22px_-14px_rgba(37,62,40,0.12)]">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FF5A36]/25 bg-[#FF5A36]/10 text-[#FF5A36]"
              >
                <Sparkles className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#FF5A36]">ظرفیت محدود</p>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#253E28]/82">
                  ظرفیت پذیرش این دوره محدود است؛ ما در جست‌وجوی استعدادهای واقعی، متعهد و
                  اثرگذار در حوزه کارآفرینی و مدیریت سلامت هستیم.
                </p>
              </div>
            </div>

            {/* Dedicated 5-person Pishgaman Salamat scholarship box */}
            <article className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl border border-[#1679C5]/35 bg-gradient-to-l from-[#FFFBE7] via-[#f2f8fd] to-[#e6f2fb] px-6 py-5 shadow-[0_10px_30px_-14px_rgba(22,121,197,0.25)] ring-1 ring-[#1679C5]/12 transition-all duration-200 hover:border-[#1679C5]/60">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-[#1679C5]/25 bg-[#1679C5]/10 px-3 py-1 text-[11px] font-semibold leading-none text-[#1679C5] whitespace-nowrap">
                  بورسیه پیشگامان سلامت
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#1679C5]/25 bg-[#1679C5]/10 text-[#1679C5]"
                >
                  <GraduationCap className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </span>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-[clamp(1.4rem,2vw,1.8rem)] font-black leading-none text-[#1679C5] tabular-nums-fa">
                  ۵ نفر
                </span>
                <p className="text-sm sm:text-[15px] font-semibold text-[#253E28]/88">
                  پنج نفر بورسیه پیشگامان سلامت در این دوره هستند
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* C. About the Program */}
      <section
        id="about-event"
        className="scroll-mt-16 w-full bg-[#FFFBE7] border-b border-[#253E28]/15 py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-16">
            {/* Editorial text column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="mx-auto w-full max-w-[60ch] px-1 sm:px-2 lg:px-4">
                <p className="text-xs font-semibold tracking-wider text-[#1679C5]">
                  درباره برنامه
                </p>
                <h2 className="mt-3 text-[clamp(1.85rem,3.3vw,2.85rem)] font-extrabold leading-[1.3] text-[#253E28] [text-wrap:balance]">
                  بستری عملی برای ورود آگاهانه به کارآفرینی و مدیریت سلامت
                </h2>

                <div className="mt-8 space-y-5 text-[15px] sm:text-base leading-[1.95] text-[#253E28]/82 text-justify [text-align-last:right]">
                  <p>
                    <span
                      className="font-en-display font-bold tracking-tight text-[#253E28]"
                      dir="ltr"
                    >
                      EMERGENCE
                    </span>{' '}
                    یک برنامه دوماهه، گزینشی و عمدتاً آنلاین در سطح ایران است که با تمرکز بر دانشجویان علوم پزشکی و با امکان حضور علاقه‌مندان از رشته‌های فنی و مهندسی، فرصتی برای شناسایی، رشد و گردهمایی استعدادهای علاقه‌مند به کارآفرینی و مدیریت در حوزه سلامت فراهم می‌کند.
                  </p>
                  <p>
                    در این مسیر، شرکت‌کنندگان با مسائل واقعی نظام سلامت آشنا می‌شوند، فرصت‌ها را تحلیل می‌کنند، در کنار افراد هم‌فکر تیم تشکیل می‌دهند و برای تبدیل ایده‌ها به راهکارهای عملی و قابل آزمون تلاش می‌کنند. آشنایی با فضای واقعی کسب‌وکار، ارتباط با فعالان و متخصصان این حوزه و ایجاد شبکه‌ای از افراد دغدغه‌مند در سراسر کشور، بخش مهمی از این تجربه خواهد بود.
                  </p>
                  <p>
                    بخش عمده برنامه به‌صورت آنلاین و با حضور شرکت‌کنندگانی از شهرهای مختلف ایران برگزار می‌شود، اما این مسیر به فضای مجازی محدود نخواهد ماند. در پایان، افراد برگزیده فرصت خواهند داشت در یک گردهمایی حضوری، به میزبانی حامیان و اسپانسرهای برنامه، در کنار یکدیگر قرار بگیرند و ارتباطات و تجربه‌های خود را عمیق‌تر کنند.
                  </p>
                  <p>
                    ما به دنبال برگزاری یک دوره آموزشی صرف نیستیم و هدف ما، شناسایی و پرورش افرادی است که بتوانند در آینده نقش مؤثری در حل مسائل و توسعه صنعت سلامت کشور داشته باشند، افرادی که علاوه بر انگیزه و ایده، برای یادگیری از تجربه، کار تیمی و به نتیجه رساندن مسئولیت‌هایشان آمادگی داشته باشند.
                  </p>
                  <p>
                    به همین دلیل، ورود به این برنامه برای همه متقاضیان امکان‌پذیر نیست. درخواست‌ها بر اساس فرم ثبت‌نام و ارزیابی اولیه بررسی می‌شوند و پس از پذیرش نیز شرکت‌کنندگان در طول مسیر با دو مرحله غربالگری و ارزیابی روبه‌رو خواهند شد. این فرایند برای حفظ کیفیت برنامه و اطمینان از حضور افرادی است که واقعاً برای این فرصت وقت و انرژی می‌گذارند.
                  </p>
                  <p>
                    با وجود هزینه واقعی و ارزش بالای اجرای چنین برنامه‌ای، بخش عمده هزینه‌ها با حمایت مجموعه پیشگامان سلامت تأمین می‌شود تا امکان حضور افراد مستعد، بدون آنکه هزینه مانع اصلی آن‌ها باشد، فراهم شود. همچنین ۵ نفر از شرکت‌کنندگان مستعد، بورسیه کامل دریافت خواهند کرد.
                  </p>
                  <p>
                    ما می‌دانیم ورود به چنین مسیری به انگیزه، تعهد و تلاش نیاز دارد، اما باور داریم فرصت‌هایی از این جنس می‌توانند نقطه شروع مسیر حرفه‌ای متفاوتی باشند. اگر برای آینده سلامت کشور دغدغه دارید و می‌خواهید فراتر از مسیرهای معمول حرکت کنید، پیشنهاد می‌کنیم این فرصت را جدی بگیرید و برای حضور در{' '}
                    <span className="font-en-display font-bold tracking-tight text-[#253E28]" dir="ltr">
                      EMERGENCE
                    </span>{' '}
                    تمام تلاش خود را به کار بگیرید.
                  </p>
                </div>
              </div>
            </div>

            {/* Uploaded event photo column */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="relative w-full h-full min-h-[320px] sm:min-h-[400px] lg:min-h-[440px] overflow-hidden border border-[#253E28]/12 bg-[#f7f2da]">
                <img
                 src={`${import.meta.env.BASE_URL}assets/aistudio/Gemini_Generated_Image__1_.jpg_____e2c13a03.jpg`}
                  alt="جلسه آنلاین و تعامل تیمی شرکت‌کنندگان برنامه"
                  className="h-full w-full object-cover object-[50%_38%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
