
/**
 * فایل داده‌های قابل ویرایش برنامه EMERGENCE
 * برای اتصال لینک واقعی ثبت‌نام، مقدار REGISTRATION_URL را با آدرس نهایی جایگزین کنید.
 */
export const REGISTRATION_URL: string | null = null;

/**
 * مسیر لوگوهای رسمی بارگذاری‌شده
 */

const BASE = import.meta.env.BASE_URL;

export const BRAND_ASSETS = {
  emergenceFull: `${BASE}assets/brand/emergence-full.png`,
  emergenceSymbolE: `${BASE}assets/brand/emergence-e.png`,
  emergenceFavicon: `${BASE}assets/brand/favicon-e.png`,
  jaragheLogo: `${BASE}assets/brand/jaraghe-logo.png`,
  pishgamanLogo: `${BASE}assets/brand/pishgaman-logo.png`,

  emergenceLetters: Array.from(
    { length: 9 },
    (_, i) => `${BASE}assets/brand/letters/letter-${i}.png`
  ),
};

export const CONTACT_PLACEHOLDERS = {
  website: 'آدرس وب‌سایت — [در انتظار ثبت]',
  email: 'نشانی ایمیل — [در انتظار ثبت]',
  social: 'شبکه‌های اجتماعی — [در انتظار ثبت]',
  contact: 'اطلاعات تماس — [در انتظار ثبت]',
};

export const HERO_COPY = {
  wordmark: 'EMERGENCE',
  sloganPartOne: 'Turn your ambition into',
  sloganImpact: 'IMPACT.',
  headline: 'از یادگیری تا خلق اثر در سلامت',
  subtitle:
    'بستری برای رشد، شبکه‌سازی و اثرگذاری استعدادهای کارآفرینی و مدیریت سلامت ایران ',
  primaryCta: 'ثبت‌نام و درخواست ورود',
  secondaryCta: 'آشنایی با مسیر برنامه',
  weeklyCommitment: '۱۲ تا ۱۵ ساعت در هفته',
};

export const HERO_COMPACT_FACTS = [
  { label: 'مدت برنامه', value: '۲ ماه', accent: 'green' as const },
  { label: 'نحوه برگزاری', value: 'آنلاین - از سراسر ایران', accent: 'blue' as const },
  { label: 'افتتاحیه برنامه', value: '۱ اسفند', accent: 'orange' as const },
  { label: 'تعهد زمانی هفتگی', value: '۱۲ تا ۱۵ ساعت', accent: 'green' as const },
];

export type PageKey = 'home' | 'contributors';

export interface NavLinkItem {
  label: string;
  href: string;
  /** True when linking to a standalone separate HTML page instead of an in-page section */
  isPage?: boolean;
  pageKey?: Exclude<PageKey, 'home'>;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'درباره برنامه', href: '#about-event' },
  { label: 'نقشه راه', href: '#roadmap' },
  { label: 'همراهان', href: '#companions' },
  { label: 'سوالات متداول', href: '#faq' },
  { label: 'مشارکت‌کنندگان', href: './contributors.html', isPage: true, pageKey: 'contributors' },
  { label: 'درباره ما', href: '#about-us' },
];

export function resolveNavHref(link: NavLinkItem, currentPage: PageKey): string {
  if (link.isPage) {
    return link.href;
  }
  return currentPage === 'home' ? link.href : `./${link.href}`;
}

export interface ProgramFact {
  value: string;
  label: string;
  badge: string;
  detail: string;
  icon: 'duration' | 'online' | 'launch' | 'internship';
  accent: 'orange' | 'blue' | 'green';
  featured?: boolean;
}

/**
 * چهار شاخص کلیدی برنامه (چیدمان کارتی افقی و پیوسته)
 */
export const PROGRAM_FACTS: ProgramFact[] = [
  {
    value: '۲ ماه',
    label: 'مدت برنامه',
    badge: 'فشرده و پویا',
    detail: '۱۲ تا ۱۵ ساعت در هفته',
    icon: 'duration',
    accent: 'green',
  },
  {
    value: 'هیبریدی',
    label: 'نحوه برگزاری',
    badge: 'انعطاف‌پذیر',
    detail: 'دوره آنلاین - میزبانی از برگزیدگان به صورت حضوری',
    icon: 'online',
    accent: 'blue',
  },
  {
    value: '۱ اسفند',
    label: 'افتتاحیه برنامه',
    badge: 'شروع دوره',
    detail: 'آغاز مسیر یادگیری و توسعه ایده',
    icon: 'launch',
    accent: 'blue',
  },
  {
    value: '۱۰ فرصت',
    label: 'فرصت کارآموزی',
    badge: 'فرصتی برای برگزیدگان',
    detail: 'برای افراد منتخب در شرکت‌های پیشرو حوزه سلامت',
    icon: 'internship',
    accent: 'orange',
    featured: true,
  },
];

export interface RoadmapWeek {
  week: number;
  weekLabel: string;
  title: string;
  phaseLabel: string;
  icon: 'mindset' | 'team' | 'validation' | 'mvp' | 'business' | 'market' | 'pitch' | 'launch';
  description: string;
  focusPoints?: string[];
  evaluation?: {
    stage: 1 | 2;
    label: string;
  };
}

export const ROADMAP_WEEKS: RoadmapWeek[] = [
  {
    week: 1,
    weekLabel: 'هفته ۱',
    phaseLabel: 'شروع و پایه‌گذاری',
    icon: 'mindset',
    title: 'ذهنیت و شناخت مسئله',
    description:
      'ذهنیت کارآفرینانه، تفکر نقادانه، حل مسئله، تفکر طراحی و آشنایی با تجربه کارآفرینان موفق.',
    focusPoints: ['ذهنیت کارآفرینانه', 'تفکر نقادانه و حل مسئله', 'تفکر طراحی'],
  },
  {
    week: 2,
    weekLabel: 'هفته ۲',
    phaseLabel: 'ارزیابی و تیم‌سازی',
    icon: 'team',
    title: 'کشف فرصت و تشکیل تیم',
    description:
      'کشف فرصت، تحقیقات بازار، شناخت مشتری و نیاز بازار، آشنایی با انواع MVP، مرحله اول ارزیابی، تشکیل تیم و شروع ایده‌پردازی.',
    focusPoints: ['تحقیقات بازار و نیاز مشتری', 'آشنایی با انواع MVP', 'تشکیل تیم و ایده‌پردازی'],
    evaluation: {
      stage: 1,
      label: 'مرحله اول ارزیابی و تشکیل تیم',
    },
  },
  {
    week: 3,
    weekLabel: 'هفته ۳',
    phaseLabel: 'شکل‌دادن ایده',
    icon: 'validation',
    title: 'ارزش پیشنهادی و اعتبارسنجی',
    description:
      'ایده‌پردازی، ارزش پیشنهادی، اعتبارسنجی ایده، آزمون فرضیه‌ها و آغاز منتورینگ تخصصی.',
    focusPoints: ['ارزش پیشنهادی', 'آزمون فرضیه‌ها', 'آغاز منتورینگ تخصصی'],
  },
  {
    week: 4,
    weekLabel: 'هفته ۴',
    phaseLabel: 'ساخت و اجرا',
    icon: 'mvp',
    title: 'شروع توسعه MVP',
    description: 'آماده‌سازی MVP و توسعه عملی محصول اولیه یا نمونه اولیه.',
    focusPoints: ['آماده‌سازی MVP', 'توسعه نمونه اولیه', 'بازخورد عملی'],
  },
  {
    week: 5,
    weekLabel: 'هفته ۵',
    phaseLabel: 'طراحی کسب‌وکار',
    icon: 'business',
    title: 'مدل کسب‌وکار و مبانی مالی',
    description:
      'طراحی مدل کسب‌وکار، مدل‌های درآمدی، مبانی مالی و اقتصاد استارتاپ، ادامه منتورینگ.',
    focusPoints: ['مدل‌های درآمدی', 'مبانی مالی استارتاپ', 'ادامه منتورینگ'],
  },
  {
    week: 6,
    weekLabel: 'هفته ۶',
    phaseLabel: 'بازار و ارزیابی',
    icon: 'market',
    title: 'ورود به بازار و فروش',
    description:
      'ورود به بازار، برندینگ، مبانی بازاریابی و فروش، مرحله دوم ارزیابی.',
    focusPoints: ['برندینگ و ورود به بازار', 'مبانی بازاریابی و فروش', 'مرور پیشرفت تیم‌ها'],
    evaluation: {
      stage: 2,
      label: 'مرحله دوم ارزیابی',
    },
  },
  {
    week: 7,
    weekLabel: 'هفته ۷',
    phaseLabel: 'روایت و ارائه',
    icon: 'pitch',
    title: 'مهارت ارائه و Pitch Deck',
    description: 'مهارت ارائه، طراحی Pitch Deck و آماده‌سازی ارائه پروژه.',
    focusPoints: ['مهارت ارائه مؤثر', 'طراحی Pitch Deck', 'تمرین ارائه پروژه'],
  },
  {
    week: 8,
    weekLabel: 'هفته ۸',
    phaseLabel: 'تکمیل و گام بعد',
    icon: 'launch',
    title: 'تکمیل و آماده‌سازی گام بعد',
    description:
      'ادامه توسعه پروژه‌ها، تکمیل خروجی‌ها، بهبود راهکارها و آماده‌سازی برای مرحله بعد.',
    focusPoints: ['تکمیل خروجی‌ها', 'بهبود راهکارها', 'آمادگی برای مرحله بعد'],
  },
];

export const LEARNING_OUTCOMES: string[] = [
  'آموزش کاربردی کارآفرینی در سلامت',
  'ارتباط با افراد مستعد و فعالان حوزه',
  'دسترسی به مدرسان و منتورهای باتجربه',
  'منتورینگ تخصصی',
  'تجربه کار تیمی و توسعه پروژه واقعی',
  '۱۰ فرصت کارآموزی برای افراد منتخب',
];

export interface PersonProfile {
  id: string;
  roleTitle: 'مدرس' | 'منتور';
  fullName: string;
  professionalTitle: string;
  bio: string;
  experience: string;
}

/**
 * اطلاعات مدرسان — قابل ویرایش
 * هیچ نام یا رزومه ساختگی درج نشده است؛ جایگاه‌ها آماده جایگزینی با اطلاعات نهایی هستند.
 */
export const INSTRUCTORS: PersonProfile[] = [
  {
    id: 'inst-1',
    roleTitle: 'مدرس',
    fullName: 'نام و نام خانوادگی مدرس اول',
    professionalTitle: 'عنوان تخصصی و حوزه تدریس — [قابل ویرایش]',
    bio: 'معرفی کوتاه مدرس، رویکرد آموزشی و محورهایی که در این بخش از برنامه ارائه می‌شود. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'سوابق مرتبط در آموزش، کارآفرینی یا مدیریت حوزه سلامت — [قابل ویرایش]',
  },
  {
    id: 'inst-2',
    roleTitle: 'مدرس',
    fullName: 'نام و نام خانوادگی مدرس دوم',
    professionalTitle: 'عنوان تخصصی و حوزه تدریس — [قابل ویرایش]',
    bio: 'معرفی کوتاه مدرس در زمینه تحقیقات بازار، شناخت نیاز واقعی مخاطبان و طراحی MVP. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'سوابق مرتبط در توسعه محصول یا مشاوره تیم‌های نوآور — [قابل ویرایش]',
  },
  {
    id: 'inst-3',
    roleTitle: 'مدرس',
    fullName: 'نام و نام خانوادگی مدرس سوم',
    professionalTitle: 'عنوان تخصصی و حوزه تدریس — [قابل ویرایش]',
    bio: 'معرفی کوتاه مدرس در زمینه مدل کسب‌وکار، ساختار درآمدی و مبانی مالی استارتاپ‌های سلامت. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'سوابق مرتبط در اقتصاد سلامت یا مدیریت کسب‌وکار — [قابل ویرایش]',
  },
  {
    id: 'inst-4',
    roleTitle: 'مدرس',
    fullName: 'نام و نام خانوادگی مدرس چهارم',
    professionalTitle: 'عنوان تخصصی و حوزه تدریس — [قابل ویرایش]',
    bio: 'معرفی کوتاه مدرس در زمینه ورود به بازار، برندینگ، فروش و طراحی Pitch Deck. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'سوابق مرتبط در بازاریابی، رشد و ارائه پروژه‌های سلامت — [قابل ویرایش]',
  },
];

/**
 * اطلاعات منتورها — قابل ویرایش
 * هیچ نام یا رزومه ساختگی درج نشده است؛ جایگاه‌ها آماده جایگزینی با اطلاعات نهایی هستند.
 */
export const MENTORS: PersonProfile[] = [
  {
    id: 'ment-1',
    roleTitle: 'منتور',
    fullName: 'نام و نام خانوادگی منتور اول',
    professionalTitle: 'نقش حرفه‌ای و حوزه منتورینگ — [قابل ویرایش]',
    bio: 'معرفی کوتاه منتور، تجربه عملی در اکوسیستم سلامت و نحوه همراهی با تیم‌های برنامه. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'تجربه مرتبط در راهبری پروژه، استارتاپ یا شبکه‌سازی حوزه سلامت — [قابل ویرایش]',
  },
  {
    id: 'ment-2',
    roleTitle: 'منتور',
    fullName: 'نام و نام خانوادگی منتور دوم',
    professionalTitle: 'نقش حرفه‌ای و حوزه منتورینگ — [قابل ویرایش]',
    bio: 'معرفی کوتاه منتور در زمینه اعتبارسنجی ایده، تعریف ارزش پیشنهادی و آماده‌سازی نمونه اولیه. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'تجربه مرتبط در محصول و کار با تیم‌های اولیه سلامت — [قابل ویرایش]',
  },
  {
    id: 'ment-3',
    roleTitle: 'منتور',
    fullName: 'نام و نام خانوادگی منتور سوم',
    professionalTitle: 'نقش حرفه‌ای و حوزه منتورینگ — [قابل ویرایش]',
    bio: 'معرفی کوتاه منتور در زمینه استراتژی ورود به بازار، ارتباط با مشتریان و شناخت محیط واقعی کسب‌وکار. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'تجربه مرتبط در توسعه کسب‌وکار و همکاری با فعالان صنعت — [قابل ویرایش]',
  },
  {
    id: 'ment-4',
    roleTitle: 'منتور',
    fullName: 'نام و نام خانوادگی منتور چهارم',
    professionalTitle: 'نقش حرفه‌ای و حوزه منتورینگ — [قابل ویرایش]',
    bio: 'معرفی کوتاه منتور در زمینه آماده‌سازی ارائه نهایی، ارزیابی پروژه‌ها و مسیرهای رشد پس از دوره. [متن قابل جایگزینی با بیوگرافی رسمی]',
    experience: 'تجربه مرتبط در ارزیابی طرح‌ها و اکوسیستم سرمایه‌گذاری — [قابل ویرایش]',
  },
];

/**
 * لیست ادغام‌شده همراهان (مدرسان و منتورها در یک سکشن واحد)
 */
export const COMPANIONS: PersonProfile[] = [...INSTRUCTORS, ...MENTORS];

export interface ContributorPerson {
  id: string;
  fullName: string;
  role: string;
  description: string;
  group: 'core' | 'product' | 'content';
}

export interface ContributorOrganization {
  id: string;
  name: string;
  collaborationType: string;
  description: string;
  logoSrc?: string;
  logoAlt?: string;
  accent: 'orange' | 'blue' | 'green';
}

/**
 * افراد مشارکت‌کننده در ساخت و اجرای EMERGENCE — قابل ویرایش
 * هیچ نام ساختگی درج نشده است؛ جایگاه‌ها آماده جایگزینی با اطلاعات نهایی هستند.
 */
export const CONTRIBUTORS_INDIVIDUALS: ContributorPerson[] = [
  {
    id: 'contrib-1',
    fullName: 'نام و نام خانوادگی همکار اول',
    role: 'طراحی و توسعه وب‌سایت — [قابل ویرایش]',
    description:
      'مشارکت در پیاده‌سازی رابط کاربری، ساختار فنی صفحات و تجربه کاربری پلتفرم معرفی برنامه.',
    group: 'product',
  },
  {
    id: 'contrib-2',
    fullName: 'نام و نام خانوادگی همکار دوم',
    role: 'طراحی هویت بصری و گرافیک — [قابل ویرایش]',
    description:
      'مشارکت در طراحی زبان بصری، المان‌های گرافیکی و هماهنگی هویت برند EMERGENCE.',
    group: 'product',
  },
  {
    id: 'contrib-3',
    fullName: 'نام و نام خانوادگی همکار سوم',
    role: 'راهبری محتوا و تدوین سرفصل‌ها — [قابل ویرایش]',
    description:
      'مشارکت در ساختاردهی نقشه راه هشت‌هفته‌ای، نگارش محتوای آموزشی و تدوین روایت برنامه.',
    group: 'content',
  },
  {
    id: 'contrib-4',
    fullName: 'نام و نام خانوادگی همکار چهارم',
    role: 'هماهنگی اجرایی و ارتباط با اکوسیستم — [قابل ویرایش]',
    description:
      'مشارکت در برنامه‌ریزی اجرایی، ارتباط با همراهان برنامه و هماهنگی جلسات و رویدادها.',
    group: 'core',
  },
  {
    id: 'contrib-5',
    fullName: 'نام و نام خانوادگی همکار پنجم',
    role: 'پشتیبانی علمی و ارزیابی — [قابل ویرایش]',
    description:
      'مشارکت در طراحی معیارهای ارزیابی شرکت‌کنندگان، منتورینگ اولیه و پایش کیفیت مسیر.',
    group: 'core',
  },
  {
    id: 'contrib-6',
    fullName: 'نام و نام خانوادگی همکار ششم',
    role: 'رسانه، اطلاع‌رسانی و روابط عمومی — [قابل ویرایش]',
    description:
      'مشارکت در معرفی رویداد در فضای دانشگاهی و اکوسیستم سلامت و ارتباط با مخاطبان.',
    group: 'content',
  },
];

/**
 * مجموعه‌ها، سازمان‌ها و تیم‌های همراه — قابل ویرایش
 * برای مجموعه‌های جدید، مسیر لوگو را در `logoSrc` قرار دهید.
 */
export const CONTRIBUTORS_ORGANIZATIONS: ContributorOrganization[] = [
  {
    id: 'org-jaraghe',
    name: 'جرقه',
    collaborationType: 'برگزارکننده همکار و طراحی علمی برنامه',
    description:
      'همکاری مشترک در طراحی مسیر آموزشی، شکل‌دهی به تجربه یادگیری عملی و راهبری جامعه مخاطبان کارآفرینی سلامت.',
    logoSrc: BRAND_ASSETS.jaragheLogo,
    logoAlt: 'لوگوی رسمی جرقه',
    accent: 'orange',
  },
  {
    id: 'org-pishgaman',
    name: 'پیشگامان سلامت',
    collaborationType: 'برگزارکننده همکار، حامی اصلی و تأمین بورسیه',
    description:
      'همراهی در تأمین بخش عمده هزینه‌های برگزاری دوره، ارائه بورسیه برای استعدادهای منتخب و اتصال به فرصت‌های واقعی صنعت سلامت.',
    logoSrc: BRAND_ASSETS.pishgamanLogo,
    logoAlt: 'لوگوی رسمی پیشگامان سلامت',
    accent: 'blue',
  },
  {
    id: 'org-partner-1',
    name: 'نام مجموعه یا سازمان همکار — [قابل ویرایش]',
    collaborationType: 'حامی علمی / میزبان کارآموزی',
    description:
      'توضیح کوتاه درباره نوع همکاری، ظرفیت یا نقش این مجموعه در همراهی با شرکت‌کنندگان و تیم‌های برنامه.',
    accent: 'green',
  },
  {
    id: 'org-partner-2',
    name: 'نام تیم یا نهاد رسانه‌ای همراه — [قابل ویرایش]',
    collaborationType: 'همراه رسانه‌ای / شبکه دانشگاهی',
    description:
      'توضیح کوتاه درباره نقش این تیم یا مجموعه در معرفی برنامه و گسترش ارتباط با استعدادهای سراسر کشور.',
    accent: 'green',
  },
];

export const PARTICIPANT_COMMITMENTS: string[] = [
  '۱۲ تا ۱۵ ساعت فعالیت در هفته',
  'مشارکت فعال در طول دو ماه',
  'همکاری تیمی و مسئولیت‌پذیری',
  'انجام وظایف و پیگیری مستمر',
  'رعایت اخلاق حرفه‌ای',
  'ارتباط منظم با اعضای تیم و برگزارکنندگان',
];

export const VALUABLE_EXPERIENCES: string[] = [
  'تجربه در کارآفرینی حوزه سلامت',
  'المپیادهای دانشجویی نوآوری یا کارآفرینی',
  'کنگره‌ها و رویدادهای نوآوری',
  'استارتاپ ویکندها',
  'پروژه‌های مرتبط یا تجربه‌های تیمی',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'EMERGENCE چیست؟',
    answer:
      'EMERGENCE یک برنامه گزینشی و دوماهه کارآفرینی و مدیریت سلامت است که با همکاری مشترک جرقه و پیشگامان سلامت برگزار می‌شود و شرکت‌کنندگان را از مرحله شناخت مسئله تا شکل‌دادن ایده و توسعه پروژه همراهی می‌کند.',
  },
  {
    question: 'چه کسانی می‌توانند ثبت‌نام کنند؟',
    answer:
      'اولویت با دانشجویان و فارغ‌التحصیلان حوزه سلامت است، اما افراد مستعد و علاقه‌مند از رشته‌های فنی، مهندسی و مدیریت نیز می‌توانند در این برنامه ثبت‌نام کنند و از حضور آن‌ها استقبال می‌شود.',
  },
  {
    question: 'آیا داشتن تجربه قبلی الزامی است؟',
    answer:
      'بله، داشتن تجربه یا پیش‌زمینه مرتبط در این حوزه برای ورود به برنامه الزامی است و اولویت با افرادی است که توانایی و آمادگی لازم برای ورود به کار عملی را دارند.',
  },
  {
    question: 'آیا برنامه کاملاً آنلاین است؟',
    answer:
      'بله، این برنامه به‌صورت کاملاً آنلاین و در سطح ملی با حضور شرکت‌کنندگان از سراسر ایران برگزار خواهد شد.',
  },
  {
    question: 'میزان تعهد زمانی چقدر است؟',
    answer:
      'شرکت‌کنندگان باید به‌طور میانگین ۱۲ تا ۱۵ ساعت در هفته برای یادگیری، کار تیمی، انجام وظایف و جلسات منتورینگ اختصاص دهند.',
  },
  {
    question: 'فرایند ارزیابی و انتخاب چگونه است؟',
    answer:
      'فرایند برنامه شامل دو مرحله ارزیابی است: مرحله اول در حوالی هفته دوم و پیش از تشکیل تیم‌ها، و مرحله دوم در حوالی هفته ششم هم‌زمان با ارزیابی پیشرفت تیم‌ها و پروژه‌ها. [معیارهای دقیق و نحوه برگزاری ارزیابی پیش از شروع دوره اعلام خواهد شد.]',
  },
  {
    question: 'آیا همه شرکت‌کنندگان فرصت کارآموزی دارند؟',
    answer:
      'خیر. در مجموع ۱۰ فرصت کارآموزی در شرکت‌های حوزه سلامت برای افراد منتخب بر اساس عملکرد و ارزیابی‌ها در طول برنامه در نظر گرفته شده است.',
  },
  {
    question: 'بعد از پایان برنامه چه اتفاقی می‌افتد؟',
    answer:
      'در پایان هفته هشتم، تیم‌ها خروجی‌ها و راهکارهای خود را برای گام بعدی آماده می‌کنند و افراد منتخب به فرصت‌های کارآموزی معرفی می‌شوند. [جزئیات برنامه پیگیری پس از دوره: قابل تکمیل توسط برگزارکنندگان.]',
  },
];
