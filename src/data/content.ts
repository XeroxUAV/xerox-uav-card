export const COLLABORATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdyrCyHC1es5C9C0Uwdr7fPwC-E5YlD8StOBGEZhG6ERmMFMw/viewform?usp=publish-editor";
export const LINKEDIN_URL = "https://www.linkedin.com/company/xeroxuav/";
export const GITHUB_URL = "https://github.com/XeroxUAV";
export const CONTACT_EMAIL = "xeroxuav@gmail.com";
export const CONTACT_EMAIL_HREF = `mailto:${CONTACT_EMAIL}`;
export const CONTACT_PHONE = "+98 914 040 32 25";
export const CONTACT_PHONE_HREF = "tel:+989140403225";

export const ASSETS = {
  heroDrone: "assets/hero-drone.webp",
  heroDroneFallback: "assets/hero-drone.jpg",
  autonomousUav: "assets/autonomous-uav.webp",
  embeddedSystems: "assets/embedded-systems.webp",
  computerVision: "assets/computer-vision.webp",
  pcb: "assets/pcb.webp",
  flightControl: "assets/flight-control.webp",
  mechanical: "assets/mechanical.webp",
  appInspection: "assets/app-inspection.webp",
  appMapping: "assets/app-mapping.webp",
  appAgriculture: "assets/app-agriculture.webp",
  demo: "assets/demo.webp",
  robocup2024: "assets/robocup.webp",
  robocup2026: "assets/robocup-2026.webp",
  team: "assets/team.webp",
  logo: "assets/xerox-logo.webp",
  facultyLogo: "assets/faculty-logo.webp",
} as const;

export type TechnicalIconName =
  | "drone"
  | "board"
  | "chip"
  | "control"
  | "mechanical"
  | "vision"
  | "energy"
  | "mapping"
  | "agriculture";

export type TerrainZoneId = "energy" | "mapping" | "agriculture";

export interface NavItem {
  id: string;
  index: string;
  label: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  english: string;
  description: string;
  tags: string[];
  icon: TechnicalIconName;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface ApplicationItem {
  id: TerrainZoneId;
  index: string;
  title: string;
  subtitle: string;
  english: string;
  description: string;
  details: string[];
  icon: TechnicalIconName;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
}

export interface ShowcaseItem {
  title: string;
  category: string;
  description: string;
  image: string;
  width: number;
  height: number;
  alt: string;
}

export interface AchievementItem {
  year: string;
  rank: string;
  competition: string;
  subtitle: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  alt: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "about", index: "02", label: "درباره‌ی ما" },
  { id: "capabilities", index: "03", label: "توانمندی‌ها" },
  { id: "applications", index: "04", label: "کاربردهای صنعتی" },
  { id: "showcase", index: "05", label: "پروژه‌ها" },
  { id: "achievements", index: "06", label: "افتخارات" },
  { id: "team", index: "07", label: "تیم" },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "سامانه‌های هوایی خودران",
    english: "AUTONOMOUS AERIAL SYSTEMS",
    description:
      "توسعه و یکپارچه‌سازی پلتفرم‌های پرنده خودران؛ از انتخاب معماری پرواز و سنسورهای ناوبری تا آماده‌سازی سامانه برای مأموریت.",
    tags: ["توسعه UAV", "پلتفرم پروازی", "رباتیک هوایی"],
    icon: "drone",
    image: ASSETS.autonomousUav,
    imageAlt: "کوادکوپتر تحقیقاتی خودران مجهز به دوربین عمق و لایدار در محیط آزمایشگاهی",
    imageWidth: 1280,
    imageHeight: 720,
  },
  {
    index: "02",
    title: "الکترونیک و طراحی PCB",
    english: "ELECTRONICS & PCB DESIGN",
    description:
      "طراحی سخت‌افزار اختصاصی، برد فلایت کنترلر و توزیع قدرت با توجه به نویز، جریان و یکپارچگی سامانه.",
    tags: ["PCB", "فلایت کنترلر", "توزیع قدرت"],
    icon: "board",
    image: ASSETS.pcb,
    imageAlt: "نمای فنی برد الکترونیکی طراحی‌شده توسط تیم Xerox UAV",
    imageWidth: 630,
    imageHeight: 605,
  },
  {
    index: "03",
    title: "سیستم‌های نهفته",
    english: "EMBEDDED SYSTEMS",
    description:
      "برنامه‌نویسی میکروکنترلرها، درایورهای بلادرنگ و اتصال لایه نرم‌افزار به سخت‌افزار برای کنترل قابل اعتماد پرنده.",
    tags: ["میکروکنترلر", "سیستم نهفته", "یکپارچه‌سازی"],
    icon: "chip",
    image: ASSETS.embeddedSystems,
    imageAlt: "برد میکروکنترلر اختصاصی متصل به لاجیک آنالایزر و اسیلوسکوپ در آزمایشگاه نهفته",
    imageWidth: 1280,
    imageHeight: 720,
  },
  {
    index: "04",
    title: "کنترل و پایداری پرواز",
    english: "CONTROL SYSTEMS",
    description:
      "کنترل پرواز، پایداری، تیونینگ و یکپارچه‌سازی سیستم برای اجرای دقیق مأموریت در شرایط واقعی.",
    tags: ["کنترل پرواز", "پایداری", "تیونینگ"],
    icon: "control",
    image: ASSETS.flightControl,
    imageAlt: "پلتفرم پروازی و سخت‌افزار کنترل پرواز در دست اعضای تیم",
    imageWidth: 659,
    imageHeight: 586,
  },
  {
    index: "05",
    title: "مهندسی مکانیک",
    english: "MECHANICAL ENGINEERING",
    description:
      "طراحی سه‌بعدی فریم، بهینه‌سازی وزن و انتخاب علمی موتور، ملخ و باتری برای راندمان پروازی.",
    tags: ["طراحی مکانیکی", "بهینه‌سازی وزن", "انتخاب ستاپ"],
    icon: "mechanical",
    image: ASSETS.mechanical,
    imageAlt: "کوادکوپتر مونتاژشده Xerox UAV با بدنه و محافظ ملخ طراحی‌شده توسط تیم مکانیک",
    imageWidth: 768,
    imageHeight: 576,
  },
  {
    index: "06",
    title: "بینایی ماشین و سیستم‌های هوشمند",
    english: "COMPUTER VISION & INTELLIGENCE",
    description:
      "پردازش تصویر روی لبه، ناوبری مبتنی بر بینایی و استخراج اطلاعات دقیق از نمای هوایی با الگوریتم‌های هوش مصنوعی و شبکه‌های عصبی.",
    tags: ["پردازش تصویر", "بینایی ماشین", "هوش مصنوعی"],
    icon: "vision",
    image: ASSETS.computerVision,
    imageAlt: "واحد پردازش لبه‌ای و دوربین استریو برای بینایی ماشین و تشخیص اهداف هوایی",
    imageWidth: 1280,
    imageHeight: 720,
  },
];

export const APPLICATIONS: ApplicationItem[] = [
  {
    id: "energy",
    index: "01",
    title: "بازرسی صنعتی",
    subtitle: "انرژی و زیرساخت",
    english: "INDUSTRIAL INSPECTION",
    description:
      "پایش از راه دور خطوط انتقال برق، دکل‌ها، خطوط لوله، مخازن و دارایی‌های صنعتی در نقاط دشوار دسترس.",
    details: [
      "خطوط انتقال برق و تجهیزات انرژی",
      "خطوط لوله نفت و گاز و مخازن ذخیره",
      "بازرسی از راه دور دارایی‌های دور و دشوار دسترس",
    ],
    icon: "energy",
    image: ASSETS.appInspection,
    imageAlt: "پهپاد بازرسی صنعتی مجهز به دوربین حرارتی و اپتیکی در حال پایش دکل برق و خطوط لوله",
    imageWidth: 1280,
    imageHeight: 720,
  },
  {
    id: "mapping",
    index: "02",
    title: "نقشه‌برداری هوایی",
    subtitle: "عمران و معدن",
    english: "AERIAL MAPPING",
    description:
      "نقشه‌برداری هوایی، بازسازی سه‌بعدی زمین و پایش تغییرات در پروژه‌های عمرانی و معدنی.",
    details: [
      "بازسازی سه‌بعدی زمین و مدل سطح دیجیتال",
      "پایش پیشرفت پروژه‌های عمرانی و معدنی",
      "برآورد تغییرات حجم خاک با مقایسه مدل‌ها",
    ],
    icon: "mapping",
    image: ASSETS.appMapping,
    imageAlt: "پهپاد نقشه‌برداری هوایی بر فراز معدن روباز برای مدل‌سازی سه‌بعدی و فتوگرامتری",
    imageWidth: 1280,
    imageHeight: 720,
  },
  {
    id: "agriculture",
    index: "03",
    title: "کشاورزی هوشمند",
    subtitle: "کشاورزی دقیق",
    english: "SMART AGRICULTURE",
    description:
      "پایش وضعیت محصول و تفاوت‌های پوشش گیاهی برای شناسایی نقاطی که نیاز به بررسی نزدیک دارند.",
    details: [
      "بررسی وضعیت و تراکم گیاهان در بخش‌های مختلف مزرعه",
      "شناسایی نقاط مشکوک روی نقشه مزرعه",
      "پشتیبانی از تصمیم‌گیری در کشاورزی دقیق",
    ],
    icon: "agriculture",
    image: ASSETS.appAgriculture,
    imageAlt: "پهپاد کشاورزی هوشمند با دوربین چندطیفی بر فراز ردیف‌های منظم مزرعه و باغ",
    imageWidth: 1280,
    imageHeight: 720,
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    title: "پلتفرم پروازی",
    category: "FLIGHT PLATFORM",
    description: "یکپارچه‌سازی سخت‌افزار پرواز و نمای نزدیک پلتفرم",
    image: ASSETS.flightControl,
    width: 659,
    height: 586,
    alt: "نمای نزدیک پلتفرم پروازی در دست اعضای تیم",
  },
  {
    title: "برد اختصاصی",
    category: "ELECTRONICS",
    description: "طراحی و توسعه برد الکترونیکی اختصاصی",
    image: ASSETS.pcb,
    width: 630,
    height: 605,
    alt: "برد الکترونیکی با مسیرهای طراحی PCB",
  },
  {
    title: "طراحی مکانیکی",
    category: "MECHANICAL",
    description: "فریم، کاور اختصاصی و محافظ ملخ طراحی‌شده توسط تیم مکانیک",
    image: ASSETS.mechanical,
    width: 768,
    height: 576,
    alt: "کوادکوپتر مونتاژشده Xerox UAV با بدنه آبی اختصاصی و محافظ ملخ",
  },
  {
    title: "نمایش عملیاتی",
    category: "ENGINEERING DEMO",
    description: "نمایش عملی سامانه در محیط آزمایشگاهی",
    image: ASSETS.demo,
    width: 1280,
    height: 853,
    alt: "نمایش پلتفرم پروازی در رویداد علمی تیم",
  },
  {
    title: "RoboCup Iran Open",
    category: "ACHIEVEMENT",
    description: "حضور تیم در مسابقات ربوکاپ آزاد ایران",
    image: ASSETS.robocup2024,
    width: 1280,
    height: 853,
    alt: "تیم Xerox UAV در مسابقات RoboCup Iran Open",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    year: "۱۴۰۳",
    rank: "مقام اول",
    competition: "RoboCup Iran Open 2024 · Flying League",
    subtitle: "هجدهمین دوره مسابقات بین‌المللی ربوکاپ آزاد ایران",
    image: ASSETS.robocup2024,
    imageWidth: 1280,
    imageHeight: 853,
    alt: "اعضای تیم Xerox UAV با تندیس مقام اول در هجدهمین دوره مسابقات RoboCup Iran Open 2024",
  },
  {
    year: "۱۴۰۵",
    rank: "مقام سوم",
    competition: "RoboCup Iran Open 2026 · Flying League",
    subtitle: "بیستمین دوره مسابقات بین‌المللی ربوکاپ آزاد ایران",
    image: ASSETS.robocup2026,
    imageWidth: 1024,
    imageHeight: 682,
    alt: "اعضای تیم Xerox UAV با تندیس مقام سوم در بیستمین دوره مسابقات RoboCup Iran Open 2026",
  },
];

export const COLLABORATION_AREAS = [
  "پروژه‌های پژوهشی صنعتی",
  "توسعه‌ی سامانه‌های UAV",
  "سخت‌افزار و الکترونیک",
  "پژوهش فنی و صنعتی",
  "حل چالش‌های صنعتی",
  "حمایت از پژوهش و تیم",
];
