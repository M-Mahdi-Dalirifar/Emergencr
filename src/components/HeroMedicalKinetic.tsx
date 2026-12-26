/**
 * لایه گرافیک متحرک پزشکی (Medical Telemetry Perimeter Layer)
 * تمام امواج قلب (ECG)، پالس‌های حیاتی (SpO₂ / Respiration) و ساختارهای پزشکی
 * به‌صورت هوشمند در حاشیه بالا، پایین و کناره‌های بیرونی صفحه قرار گرفته‌اند تا
 * هیچ خط متحرکی از روی لوگو، تیتر، اعداد یا دکمه‌ها عبور نکند.
 */
export function HeroMedicalKinetic() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Very faint medical graph grid strictly along the outer edges */}
      <div
        className="absolute inset-x-0 top-0 h-[108px] medical-grid opacity-80"
        style={{
          maskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 55%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[136px] medical-grid opacity-85"
        style={{
          maskImage: 'linear-gradient(to top, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, black 60%, transparent 100%)',
        }}
      />

      {/* ====== TOP CLINICAL TELEMETRY STRIP (completely above hero text) ====== */}
      <div className="absolute inset-x-0 top-0 h-[96px] overflow-hidden border-b border-[#253E28]/[0.07]">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Baseline guides */}
          <line x1="0" y1="34" x2="1440" y2="34" stroke="#253E28" strokeOpacity="0.09" strokeWidth="1" strokeDasharray="3 6" />
          <line x1="0" y1="70" x2="1440" y2="70" stroke="#1679C5" strokeOpacity="0.09" strokeWidth="1" strokeDasharray="2 7" />

          {/* Lead I — Orange ECG trace */}
          <path
            pathLength="1000"
            d="M0 34 L110 34 L124 27 L136 34 L162 34 L172 44 L184 9 L196 54 L208 26 L220 34 L268 34 C280 24, 294 24, 306 34 L470 34 L484 27 L496 34 L522 34 L532 44 L544 10 L556 54 L568 26 L580 34 L630 34 C642 24, 656 24, 668 34 L860 34 L874 27 L886 34 L912 34 L922 43 L934 11 L946 53 L958 26 L970 34 L1022 34 C1034 24, 1048 24, 1060 34 L1220 34 L1234 27 L1246 34 L1272 34 L1282 44 L1294 9 L1306 54 L1318 26 L1330 34 L1440 34"
            stroke="#FF5A36"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="anim-ecg-top-a"
          />

          {/* SpO2 Plethysmograph — Pishgaman Blue wave */}
          <path
            pathLength="1000"
            d="M0 70 C24 70, 32 48, 52 48 C68 48, 72 64, 88 61 C100 59, 112 70, 144 70 C168 70, 176 48, 196 48 C212 48, 216 64, 232 61 C244 59, 256 70, 288 70 C312 70, 320 48, 340 48 C356 48, 360 64, 376 61 C388 59, 400 70, 432 70 C456 70, 464 48, 484 48 C500 48, 504 64, 520 61 C532 59, 544 70, 576 70 C600 70, 608 48, 628 48 C644 48, 648 64, 664 61 C676 59, 688 70, 720 70 C744 70, 752 48, 772 48 C788 48, 792 64, 808 61 C820 59, 832 70, 864 70 C888 70, 896 48, 916 48 C932 48, 936 64, 952 61 C964 59, 976 70, 1008 70 C1032 70, 1040 48, 1060 48 C1076 48, 1080 64, 1096 61 C1108 59, 1120 70, 1152 70 C1176 70, 1184 48, 1204 48 C1220 48, 1224 64, 1240 61 C1252 59, 1264 70, 1296 70 C1320 70, 1328 48, 1348 48 C1364 48, 1368 64, 1384 61 C1396 59, 1408 70, 1440 70"
            stroke="#1679C5"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="anim-ecg-top-b"
          />
        </svg>
      </div>

      {/* ====== BOTTOM CLINICAL TELEMETRY STRIP (clean unified transition into Key Facts) ====== */}
      <div className="absolute inset-x-0 bottom-0 h-[108px] overflow-hidden">
        <svg
          viewBox="0 0 1440 108"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Delicate horizontal reference guides */}
          <line x1="0" y1="38" x2="1440" y2="38" stroke="#FF5A36" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="3 6" />
          <line x1="0" y1="74" x2="1440" y2="74" stroke="#1679C5" strokeOpacity="0.08" strokeWidth="1" strokeDasharray="2 7" />

          {/* Continuous faint base traces so waves stay unified edge-to-edge without abrupt cutoffs */}
          <path
            d="M0 38 L85 38 L98 30 L110 38 L136 38 L146 50 L160 12 L174 61 L188 29 L200 38 L245 38 C258 27, 274 27, 286 38 L430 38 L443 30 L455 38 L481 38 L491 50 L505 12 L519 61 L533 29 L545 38 L590 38 C603 27, 619 27, 631 38 L790 38 L803 30 L815 38 L841 38 L851 50 L865 12 L879 61 L893 29 L905 38 L950 38 C963 27, 979 27, 991 38 L1140 38 L1153 30 L1165 38 L1191 38 L1201 50 L1215 12 L1229 61 L1243 29 L1255 38 L1300 38 C1313 27, 1329 27, 1341 38 L1440 38"
            stroke="#FF5A36"
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M0 74 L210 74 L224 67 L236 74 L262 74 L272 85 L284 50 L296 93 L308 66 L320 74 L365 74 C378 64, 392 64, 404 74 L595 74 L609 67 L621 74 L647 74 L657 85 L669 50 L681 93 L693 66 L705 74 L750 74 C763 64, 777 64, 789 74 L980 74 L994 67 L1006 74 L1032 74 L1042 85 L1054 50 L1066 93 L1078 66 L1090 74 L1135 74 C1148 64, 1162 64, 1174 74 L1320 74 L1334 67 L1346 74 L1372 74 L1382 85 L1394 50 L1406 93 L1418 66 L1440 74"
            stroke="#1679C5"
            strokeOpacity="0.15"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Primary warm orange animated ECG sweep */}
          <path
            pathLength="1000"
            d="M0 38 L85 38 L98 30 L110 38 L136 38 L146 50 L160 12 L174 61 L188 29 L200 38 L245 38 C258 27, 274 27, 286 38 L430 38 L443 30 L455 38 L481 38 L491 50 L505 12 L519 61 L533 29 L545 38 L590 38 C603 27, 619 27, 631 38 L790 38 L803 30 L815 38 L841 38 L851 50 L865 12 L879 61 L893 29 L905 38 L950 38 C963 27, 979 27, 991 38 L1140 38 L1153 30 L1165 38 L1191 38 L1201 50 L1215 12 L1229 61 L1243 29 L1255 38 L1300 38 C1313 27, 1329 27, 1341 38 L1440 38"
            stroke="#FF5A36"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="anim-ecg-orange"
          />

          {/* Secondary deep blue animated ECG sweep */}
          <path
            pathLength="1000"
            d="M0 74 L210 74 L224 67 L236 74 L262 74 L272 85 L284 50 L296 93 L308 66 L320 74 L365 74 C378 64, 392 64, 404 74 L595 74 L609 67 L621 74 L647 74 L657 85 L669 50 L681 93 L693 66 L705 74 L750 74 C763 64, 777 64, 789 74 L980 74 L994 67 L1006 74 L1032 74 L1042 85 L1054 50 L1066 93 L1078 66 L1090 74 L1135 74 C1148 64, 1162 64, 1174 74 L1320 74 L1334 67 L1346 74 L1372 74 L1382 85 L1394 50 L1406 93 L1418 66 L1440 74"
            stroke="#1679C5"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="anim-ecg-blue"
          />
        </svg>
      </div>

      {/* ====== OUTER-EDGE MEDICAL MOTIF (DNA double helix removed) ====== */}

      {/* Far-left minimal molecular cluster & clinical crosses (hidden on narrow mobile) */}
      <svg
        viewBox="0 0 80 420"
        fill="none"
        className="hidden xl:block absolute left-3 top-1/2 -translate-y-1/2 h-[380px] w-[58px] opacity-45"
      >
        <g className="anim-float-a" transform="translate(8, 36)">
          <polygon
            points="22,0 44,12.5 44,37.5 22,50 0,37.5 0,12.5"
            stroke="#1679C5"
            strokeWidth="1.3"
            fill="#1679C5"
            fillOpacity="0.04"
          />
          <circle cx="22" cy="0" r="3" fill="#FF5A36" className="anim-node-breath" />
          <circle cx="44" cy="37.5" r="2.5" fill="#1679C5" />
        </g>
        <g className="anim-float-b" transform="translate(22, 165)">
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#FF5A36" strokeWidth="1.8" />
          <line x1="0" y1="-8" x2="0" y2="8" stroke="#FF5A36" strokeWidth="1.8" />
        </g>
        <g className="anim-float-a" transform="translate(22, 240)">
          <circle cx="0" cy="0" r="14" stroke="#253E28" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 4" />
          <circle cx="0" cy="0" r="3" fill="#1679C5" className="anim-node-breath" />
        </g>
        <g className="anim-float-b" transform="translate(10, 325)">
          <polygon
            points="20,0 40,11.5 40,34.5 20,46 0,34.5 0,11.5"
            stroke="#253E28"
            strokeWidth="1.15"
            fill="none"
          />
          <circle cx="20" cy="46" r="2.8" fill="#FF5A36" />
        </g>
      </svg>
    </div>
  );
}
