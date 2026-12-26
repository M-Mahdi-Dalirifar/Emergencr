import { useMemo, useRef, useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { BRAND_ASSETS, HERO_COPY } from '../data/programData';
import { HeroMedicalKinetic } from './HeroMedicalKinetic';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export function HeroSection({ onRegisterClick }: HeroSectionProps) {
  const [animKey, setAnimKey] = useState(0);
  const logoBlockRef = useRef<HTMLDivElement>(null);
  const headlineBlockRef = useRef<HTMLDivElement>(null);
  const ctaBlockRef = useRef<HTMLDivElement>(null);

  const safeZoneRefs = useMemo(
    () => [logoBlockRef, headlineBlockRef, ctaBlockRef],
    []
  );

  return (
    <section
      id="top"
      className="relative min-h-[calc(100svh-4rem)] w-full overflow-hidden bg-[#FFFBE7] paper-grain border-b border-[#253E28]/15 flex items-center"
    >
      {/* Dynamic interactive ECG/EEG medical biosignal canvas layer */}
      <HeroMedicalKinetic safeZoneRefs={safeZoneRefs} />

      <div
        dir="ltr"
        className="relative z-10 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-14 xl:px-20 pt-28 pb-36 sm:pt-32 sm:pb-40 lg:pt-32 lg:pb-44"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-12">
          {/* LEFT COLUMN: Official full EMERGENCE logo with falling individual original letters + delayed slogan */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div ref={logoBlockRef} className="w-full max-w-[540px]">
              <div key={animKey} className="w-full">
                {/* Official EMERGENCE logo container (exact aspect ratio 1212 / 373) */}
                <div
                  onClick={() => setAnimKey((k) => k + 1)}
                  title="پخش مجدد"
                  className="relative w-full aspect-[1212/373] cursor-pointer"
                  role="img"
                  aria-label="EMERGENCE"
                >
                  {/* Individual original-artwork letter layers falling sequentially from above */}
                  {BRAND_ASSETS.emergenceLetters.map((src, idx) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="anim-letter-drop pointer-events-none select-none absolute inset-0 h-full w-full object-contain"
                      style={{
                        animationDelay: `${idx * 0.11}s`,
                      }}
                    />
                  ))}

                  {/* Untouched complete official logo settles cleanly on top after animation */}
                  <img
                    src={BRAND_ASSETS.emergenceFull}
                    alt="EMERGENCE"
                    draggable={false}
                    className="anim-logo-complete pointer-events-none select-none absolute inset-0 h-full w-full object-contain"
                  />
                </div>

                {/* Deliberately staggered English slogan */}
                <div className="mt-5 sm:mt-6 flex flex-col items-start gap-1">
                  <p className="anim-slogan-first font-en-display text-[clamp(1.1rem,2.2vw,1.75rem)] font-medium tracking-[-0.015em] text-[#253E28]/85 leading-tight">
                    {HERO_COPY.sloganPartOne}
                  </p>
                  <div className="flex items-center gap-4">
                    <p className="anim-slogan-impact font-en-display text-[clamp(1.65rem,3.4vw,2.65rem)] font-black tracking-[-0.03em] text-[#FF5A36] leading-none">
                      {HERO_COPY.sloganImpact}
                    </p>
                    <span
                      aria-hidden="true"
                      className="anim-slogan-rule hidden sm:block h-[2px] w-16 bg-[#1679C5]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (RTL): Persian headline, supporting text, CTAs */}
          <div
            dir="rtl"
            className="lg:col-span-5 flex flex-col items-start text-right lg:pr-8 lg:border-r lg:border-[#253E28]/15"
          >
            <div ref={headlineBlockRef} className="w-full">
              <h1 className="text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.3] text-[#253E28] [text-wrap:balance]">
                {HERO_COPY.headline}
              </h1>

              <p className="mt-5 max-w-lg text-[15px] sm:text-base leading-[1.95] text-[#253E28]/82">
                {HERO_COPY.subtitle}
              </p>
            </div>

            <div ref={ctaBlockRef} className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onRegisterClick}
                className="inline-flex items-center justify-center rounded-full bg-[#FF5A36] px-7 sm:px-8 py-3.5 text-sm font-bold text-[#FFFBE7] hover:bg-[#253E28] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#253E28] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFBE7]"
              >
                {HERO_COPY.primaryCta}
              </button>
              <a
                href="#roadmap"
                className="inline-flex items-center gap-2 rounded-full border border-[#253E28]/25 px-6 sm:px-7 py-3.5 text-sm font-semibold text-[#253E28] hover:border-[#1679C5] hover:text-[#1679C5] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1679C5]"
              >
                <span>{HERO_COPY.secondaryCta}</span>
                <ArrowDownLeft className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless hairline divider flowing into the Key Facts section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-l from-[#1679C5]/30 via-[#253E28]/15 to-[#FF5A36]/30"
      />
    </section>
  );
}
