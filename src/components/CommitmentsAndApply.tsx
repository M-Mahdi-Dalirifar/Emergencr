import { PARTICIPANT_COMMITMENTS } from '../data/programData';

/**
 * بخش تعهدات و مخاطبان برنامه
 * مطابق درخواست کاربر:
 * - عنوان روشن: «تعهداتی که از شرکت‌کنندگان نیاز داریم»
 * - بخش «تعهدات برگزارکنندگان» به‌طور کامل حذف شده است.
 */
export function CommitmentsAndApply() {
  return (
    <>
      {/* I. Participant Commitments ONLY */}
      <section
        id="commitments"
        className="w-full bg-[#FFFBE7] border-b border-[#253E28]/15 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl pb-10 border-b border-[#253E28]/15">
            <h2 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.3] text-[#253E28] [text-wrap:balance]">
              تعهداتی که از شرکت‌کنندگان نیاز داریم
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:gap-x-10 lg:gap-x-14">
            {PARTICIPANT_COMMITMENTS.map((item, idx) => (
              <div
                key={item}
                className="py-7 border-b border-[#253E28]/15 flex items-baseline gap-5"
              >
                <span className="font-en-display text-sm font-bold tabular-nums-fa text-[#FF5A36] shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-base sm:text-lg font-semibold text-[#253E28] leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. Who Should Apply */}
      <section
        id="apply"
        className="w-full bg-[#f7f2da] border-b border-[#253E28]/15 py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-16">
            {/* Editorial visual column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] w-full overflow-hidden border border-[#253E28]/15 bg-[#FFFBE7]">
                <img
                  src="/src/assets/images/apply_editorial_space_1798226327453.jpg"
                  alt="فضای آموزشی و همکاری تیمی مینیمال برای نوآوری در سلامت"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Content column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#1679C5]">
                شرایط و معیارهای حضور
              </p>
              <h2 className="mt-3 text-[clamp(1.85rem,3.3vw,2.8rem)] font-extrabold leading-[1.3] text-[#253E28] [text-wrap:balance]">
                این برنامه برای چه کسانی طراحی شده است؟
              </h2>

              <p className="mt-5 text-[15px] sm:text-base leading-[1.95] text-[#253E28]/82 max-w-[65ch]">
                <span className="font-en-display font-bold" dir="ltr">
                  EMERGENCE
                </span>{' '}
                برای کسانی طراحی شده است که علاقه واقعی به کارآفرینی و مدیریت در حوزه سلامت
                دارند. اولویت اصلی این برنامه با دانشجویان و فارغ‌التحصیلان حوزه سلامت است؛ با
                این حال از دانشجویان و فارغ‌التحصیلان رشته‌های فنی، مهندسی و مدیریت نیز استقبال
                خوبی می‌شود. اولویت پذیرش با افرادی است که در این زمینه توانایی و انگیزه واقعی
                دارند و آماده کار عملی و تیمی هستند.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
