import w1MindsetImg from '../assets/images/roadmap_w1_mindset_1798268148239.jpg';
import w2TeamImg from '../assets/images/roadmap_w2_team_1798268148967.jpg';
import w3ValidationImg from '../assets/images/roadmap_w3_validation_1798268149834.jpg';
import w4BusinessImg from '../assets/images/roadmap_w4_business_1798268149209.jpg';
import w5MvpImg from '../assets/images/roadmap_w5_mvp_1798268151206.jpg';
import w6MarketImg from '../assets/images/roadmap_w6_market_1798268150281.jpg';

interface RoadmapWeekArtworkProps {
  week: number;
  title: string;
  active: boolean;
}

const WEEK_IMAGES: Record<number, string> = {
  1: w1MindsetImg,
  2: w2TeamImg,
  3: w3ValidationImg,
  4: w5MvpImg,
  5: w4BusinessImg,
  6: w6MarketImg,
};

/**
 * تصویرسازی‌های ملایم و هماهنگ با هر هفته که به‌صورت زیرتصویر در سمت چپ اسلاید
 * و بدون مزاحمت برای نظم نوشته‌ها قرار می‌گیرند.
 */
export function RoadmapWeekArtwork({ week, title, active }: RoadmapWeekArtworkProps) {
  const imageSrc = WEEK_IMAGES[week];
  const stateClass = active
    ? 'opacity-100 scale-100 translate-y-0'
    : 'opacity-0 scale-[0.97] translate-y-4 pointer-events-none';

  return (
    <div
      className={`absolute inset-0 flex items-center justify-start transition-all duration-500 ease-out ${stateClass}`}
      aria-hidden={!active}
    >
      {imageSrc ? (
        <div
          className="relative w-full max-w-[260px] sm:max-w-[330px] lg:max-w-[400px] aspect-square overflow-hidden opacity-20 sm:opacity-25 lg:opacity-[0.34]"
          style={{
            maskImage: 'radial-gradient(circle, black 42%, transparent 86%)',
            WebkitMaskImage: 'radial-gradient(circle, black 42%, transparent 86%)',
          }}
        >
          <img
            src={imageSrc}
            alt=""
            referrerPolicy="no-referrer"
            draggable={false}
            className="h-full w-full object-contain select-none saturate-[0.72] contrast-[0.92] brightness-[0.95]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#253E28]/25 pointer-events-none"
          />
        </div>
      ) : week === 7 ? (
        /* Week 7: Subtle Presentation & Pitch Deck Stage */
        <svg
          viewBox="0 0 420 420"
          fill="none"
          aria-label={`تصویرسازی ${title}`}
          className="w-full max-w-[250px] sm:max-w-[310px] lg:max-w-[370px] h-auto select-none opacity-20 sm:opacity-25 lg:opacity-[0.32]"
        >
          {/* Tripod legs */}
          <line x1="210" y1="248" x2="210" y2="318" stroke="#FFFBE7" strokeWidth="8" strokeLinecap="round" />
          <line x1="210" y1="286" x2="148" y2="348" stroke="#FFFBE7" strokeWidth="8" strokeLinecap="round" />
          <line x1="210" y1="286" x2="272" y2="348" stroke="#FFFBE7" strokeWidth="8" strokeLinecap="round" />

          {/* Main Pitch Deck Screen */}
          <rect x="66" y="76" width="288" height="178" rx="10" fill="#FFFBE7" />
          <rect x="78" y="88" width="264" height="154" rx="5" fill="#1d3220" />

          {/* Screen top header bar */}
          <rect x="94" y="102" width="110" height="10" rx="5" fill="#FFFBE7" />
          <rect x="292" y="98" width="32" height="32" rx="6" fill="#1679C5" />
          <line x1="308" y1="106" x2="308" y2="122" stroke="#FFFBE7" strokeWidth="4" strokeLinecap="round" />
          <line x1="300" y1="114" x2="316" y2="114" stroke="#FFFBE7" strokeWidth="4" strokeLinecap="round" />

          {/* Vivid rising pitch chart bars */}
          <rect x="102" y="192" width="28" height="34" rx="3" fill="#1679C5" />
          <rect x="142" y="172" width="28" height="54" rx="3" fill="#1679C5" />
          <rect x="182" y="150" width="28" height="76" rx="3" fill="#FF5A36" />
          <rect x="222" y="128" width="28" height="98" rx="3" fill="#FF5A36" />

          {/* Crisp ECG trend line */}
          <path
            d="M96 206 L132 186 L156 196 L186 146 L210 174 L248 118 L278 148 L322 148"
            stroke="#FFFBE7"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="248" cy="118" r="7" fill="#FF5A36" stroke="#FFFBE7" strokeWidth="3" />

          {/* Presenter silhouette & microphone in foreground */}
          <circle cx="112" cy="272" r="22" fill="#FF5A36" />
          <path d="M74 358 C74 318, 92 300, 112 300 C132 300, 150 318, 150 358 Z" fill="#FF5A36" />
          <rect x="138" y="316" width="54" height="46" rx="4" fill="#1679C5" />
          <rect x="130" y="310" width="70" height="10" rx="4" fill="#FFFBE7" />
          {/* Pointer line */}
          <line x1="138" y1="306" x2="228" y2="188" stroke="#FFFBE7" strokeWidth="4" strokeLinecap="round" />

          {/* Base stage glow bar */}
          <rect x="54" y="356" width="312" height="8" rx="4" fill="#FF5A36" />
        </svg>
      ) : (
        /* Week 8: Subtle Launch & Next Chapter */
        <svg
          viewBox="0 0 420 420"
          fill="none"
          aria-label={`تصویرسازی ${title}`}
          className="w-full max-w-[250px] sm:max-w-[310px] lg:max-w-[370px] h-auto select-none opacity-20 sm:opacity-25 lg:opacity-[0.32]"
        >
          {/* Bright horizon arc */}
          <path d="M44 334 Q210 278 376 334" stroke="#FFFBE7" strokeWidth="5" strokeLinecap="round" />
          <circle cx="290" cy="132" r="56" fill="#1679C5" fillOpacity="0.28" />

          {/* Dynamic launch trail */}
          <path
            d="M84 328 C126 296, 166 266, 214 218"
            stroke="#FF5A36"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M96 346 C144 316, 184 286, 232 238"
            stroke="#1679C5"
            strokeWidth="7"
            strokeLinecap="round"
          />

          {/* Bold ascending healthcare rocket / growth vessel */}
          <g transform="translate(248, 174) rotate(45)">
            {/* Side fins */}
            <path d="M-28 24 L-52 56 L-18 46 Z" fill="#FF5A36" />
            <path d="M28 24 L52 56 L18 46 Z" fill="#FF5A36" />
            {/* Main body */}
            <path
              d="M0 -88 C34 -42, 34 10, 26 48 L-26 48 C-34 10, -34 -42, 0 -88 Z"
              fill="#FFFBE7"
            />
            {/* Nose cone */}
            <path d="M0 -88 C18 -64, 24 -44, 26 -28 L-26 -28 C-24 -44, -18 -64, 0 -88 Z" fill="#FF5A36" />
            {/* Medical cross window */}
            <circle cx="0" cy="4" r="19" fill="#1679C5" />
            <line x1="0" y1="-6" x2="0" y2="14" stroke="#FFFBE7" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="-10" y1="4" x2="10" y2="4" stroke="#FFFBE7" strokeWidth="5.5" strokeLinecap="round" />
            {/* Exhaust flame */}
            <path d="M-16 48 L0 86 L16 48 Z" fill="#FF5A36" />
          </g>

          {/* Completed milestone badge on lower left */}
          <circle cx="118" cy="212" r="38" fill="#1679C5" />
          <path
            d="M100 212 L113 225 L138 198"
            stroke="#FFFBE7"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Orbit stars / nodes */}
          <circle cx="176" cy="96" r="7" fill="#FF5A36" />
          <circle cx="332" cy="242" r="9" fill="#FFFBE7" />
          <circle cx="342" cy="98" r="6" fill="#FF5A36" />
        </svg>
      )}
    </div>
  );
}
