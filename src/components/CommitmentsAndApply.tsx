import applyEditorialSpaceImg from '../assets/images/apply_editorial_space_1798226327453.jpg';
import { PARTICIPANT_COMMITMENTS } from '../data/programData';

/**
 * بخش مخاطبان و تعهدات شرکت‌کنندگان برنامه
 * ترتیب جدید:
 * ۱. «این برنامه برای چه کسانی طراحی شده است؟»
 * ۲. «تعهداتی که از شرکت‌کنندگان نیاز داریم» (بلافاصله در ادامه با جریان بصری یکپارچه)
 */
export function CommitmentsAndApply() {
  return (
    <div className="w-full bg-[#f7f2da] border-b border-[#253E28]/15">
      {/* J. Who Should Apply */}
      <section
        id="apply"
        className="scroll-mt-16 w-full pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20 lg:pb-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-12 lg:gap-16">
            {/* Editorial visual column */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative h-full min-h-[300px] sm:min-h-[380px] w-full overflow-hidden border border-[#253E28]/15 bg-[#FFFBE7]">
                <img
                  src={applyEditorialSpaceImg}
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

      {/* Subtle hairline connector creating one unified visual flow */}
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12" aria-hidden="true">
        <div className="h-[1px] w-full bg-[#253E28]/15" />
      </div>

      {/* I. Participant Commitments — immediately below Who Should Apply */}
      <section
        id="commitments"
        className="scroll-mt-16 w-full pt-14 sm:pt-18 lg:pt-20 pb-20 sm:pb-24 lg:pb-28"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl pb-8 sm:pb-10">
            <p className="text-xs font-semibold tracking-wider text-[#FF5A36]">
              همراهی متعهدانه در طول دوره
            </p>
            <h2 className="mt-2.5 text-[clamp(1.75rem,3vw,2.55rem)] font-extrabold leading-[1.3] text-[#253E28] [text-wrap:balance]">
              تعهداتی که از شرکت‌کنندگان نیاز داریم
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14 border-t border-[#253E28]/15">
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
    </div>
  );
}
