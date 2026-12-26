import { LEARNING_OUTCOMES } from '../data/programData';

export function OutcomesSection() {
  return (
    <section
      id="outcomes"
      className="w-full bg-[#FFFBE7] border-b border-[#253E28]/15 py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Heading column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-semibold tracking-wider text-[#FF5A36]">
              ارزش شرکت در دوره
            </p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.3vw,2.8rem)] font-extrabold leading-[1.3] text-[#253E28] [text-wrap:balance]">
              دستاوردها و فرصت‌ها
            </h2>
            <p className="mt-5 text-[15px] leading-[1.9] text-[#253E28]/75 max-w-md">
              ۱۰ فرصت کارآموزی در شرکت‌های حوزه سلامت برای افراد منتخب بر اساس ارزیابی‌های طول
              دوره در نظر گرفته شده است.
            </p>
          </div>

          {/* Editorial numbered outcomes list */}
          <div className="lg:col-span-7 divide-y divide-[#253E28]/15 border-t border-b border-[#253E28]/15">
            {LEARNING_OUTCOMES.map((outcome, index) => {
              const isInternship = index === LEARNING_OUTCOMES.length - 1;

              return (
                <div
                  key={outcome}
                  className="py-6 sm:py-7 flex items-baseline gap-6 sm:gap-8 group"
                >
                  <span
                    className={`font-en-display text-sm sm:text-base font-bold tabular-nums-fa shrink-0 ${
                      isInternship
                        ? 'text-[#FF5A36]'
                        : 'text-[#253E28]/45 group-hover:text-[#FF5A36] transition-colors'
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <p className="text-base sm:text-lg lg:text-xl font-semibold text-[#253E28] leading-relaxed">
                    {outcome}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
