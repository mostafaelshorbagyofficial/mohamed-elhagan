export type Locale = "en" | "ar";

export interface BilingualText {
  en: string;
  ar: string;
}

export interface TimelineEntry {
  id: string;
  period: BilingualText;
  title: BilingualText;
  organization: BilingualText;
  location: BilingualText;
  note?: BilingualText;
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  displayEn: string;
  displayAr: string;
  label: BilingualText;
  sublabel: BilingualText;
}

export const PROFILE_CONTACT = {
  email: "me@elhagan.com",
  phoneEgypt: "+20 106 111 9700",
  phoneEgyptHref: "tel:+201061119700",
  whatsapp: "+20 111 007 0072",
  whatsappHref: "https://wa.me/201110070072",
  phoneFrance: "+33 6 25 90 74 46",
  phoneFranceHref: "tel:+33625907446",
  website: "https://www.elhagan.com",
  promediaUrl: "https://pro-media.net/",
  locations: {
    en: "Egypt — France (Cairo & Paris)",
    ar: "مصر — فرنسا (القاهرة وباريس)",
  },
} as const;

export const SOCIAL_PROFILES = [
  {
    id: "youtube",
    name: "YouTube",
    handle: "@MohamedElhagan",
    url: "https://www.youtube.com/@MohamedElhagan",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@m.ellhagan",
    url: "https://www.instagram.com/m.ellhagan/",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "MohamedElhaganPromedia",
    url: "https://www.facebook.com/MohamedElhaganPromedia",
  },
  {
    id: "tiktok",
    name: "TikTok",
    handle: "@elhaganofficial",
    url: "https://www.tiktok.com/@elhaganofficial",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "Mohamed Elhagan",
    url: "https://www.linkedin.com/in/mohamed-mahmoud-elhagan-09ba2a338/",
  },
  {
    id: "vimeo",
    name: "Vimeo (ProMedia)",
    handle: "promediaproduction",
    url: "https://vimeo.com/promediaproduction",
  },
] as const;

export const VERIFIED_ROLES: BilingualText[] = [
  { en: "Creative Director", ar: "مدير إبداعي" },
  { en: "Producer", ar: "منتج إعلامي" },
  { en: "Content Creator", ar: "صانع محتوى" },
  { en: "Founder & CEO of ProMedia", ar: "المؤسس والرئيس التنفيذي لـ ProMedia" },
  { en: "Media Personality", ar: "إعلامي ومقدم برامج" },
  { en: "Influencer", ar: "مؤثر رقمي" },
  { en: "Lecturer", ar: "محاضر ومدرب إعلامي" },
  { en: "Marketing Consultant", ar: "مستشار تسويق وهوية" },
  { en: "Public Speaker", ar: "متحدث عام" },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "followers",
    value: 3,
    suffix: "M+",
    displayEn: "3M+",
    displayAr: "+3 مليون",
    label: { en: "Followers", ar: "متابع" },
    sublabel: {
      en: "Cumulative audience across social platforms",
      ar: "الجمهور التراكمي عبر منصات التواصل الاجتماعي",
    },
  },
  {
    id: "views",
    value: 1,
    suffix: "B+",
    displayEn: "1B+",
    displayAr: "+1 مليار",
    label: { en: "Views", ar: "مشاهدة" },
    sublabel: {
      en: "Reported cumulative video views",
      ar: "إجمالي المشاهدات المسجّلة عبر المنصات",
    },
  },
  {
    id: "likes",
    value: 500,
    suffix: "M+",
    displayEn: "500M+",
    displayAr: "+500 مليون",
    label: { en: "Likes", ar: "تفاعل وإعجاب" },
    sublabel: {
      en: "Reported audience interactions & engagement",
      ar: "إجمالي التفاعلات والإعجابات الموثّقة",
    },
  },
];

// Exact dates preserved verbatim from Mohamed Elhagan Portfolio 2.pdf (Page 1)
export const EDUCATION_TIMELINE: TimelineEntry[] = [
  {
    id: "edu-cicf",
    period: { en: "2017 – 2019", ar: "2017 – 2019" },
    title: { en: "Diploma of Direction", ar: "دبلوم الإخراج السينمائي والتلفزيوني" },
    organization: { en: "CICF", ar: "CICF" },
    location: { en: "Paris, France", ar: "باريس، فرنسا" },
  },
  {
    id: "edu-cairo",
    period: { en: "2008 – 2009", ar: "2008 – 2009" },
    title: { en: "Diploma of Radio & TV", ar: "دبلوم الإذاعة والتلفزيون" },
    organization: { en: "Cairo University", ar: "جامعة القاهرة" },
    location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  },
  {
    id: "edu-ufc",
    period: { en: "1999 – 2003", ar: "1999 – 2003" },
    title: { en: "Bachelor of Egyptology", ar: "بكالوريوس علم المصريات" },
    organization: {
      en: "Université Française du Caire",
      ar: "الجامعة الفرنسية بالقاهرة (Université Française du Caire)",
    },
    location: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
  },
];

// Exact dates preserved verbatim from Mohamed Elhagan Portfolio 2.pdf (Page 1)
// Overlapping periods reflect concurrent leadership & broadcast engagements
export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: "exp-promedia",
    period: { en: "2014 – Present", ar: "2014 – الحاضر" },
    title: { en: "Founder & CEO", ar: "المؤسس والرئيس التنفيذي" },
    organization: {
      en: "ProMedia Production House",
      ar: "شركة بروميديا للإنتاج الإعلامي (ProMedia Production House)",
    },
    location: { en: "Egypt", ar: "مصر" },
  },
  {
    id: "exp-vas",
    period: { en: "2011 – 2014", ar: "2011 – 2014" },
    title: { en: "Executive Director", ar: "المدير التنفيذي" },
    organization: { en: "Value Added Services", ar: "Value Added Services" },
    location: { en: "Egypt – KSA", ar: "مصر – السعودية" },
  },
  {
    id: "exp-image",
    period: { en: "2010 – 2014", ar: "2010 – 2014" },
    title: { en: "Co-founder & CEO", ar: "الشريك المؤسس والرئيس التنفيذي" },
    organization: {
      en: "Image Media Production House",
      ar: "إيمدج ميديا للإنتاج الإعلامي (Image Media)",
    },
    location: { en: "Egypt", ar: "مصر" },
  },
  {
    id: "exp-cordoba",
    period: { en: "2008 – 2010", ar: "2008 – 2010" },
    title: { en: "Producer", ar: "منتج برامج" },
    organization: { en: "Cordoba TV", ar: "قناة قرطبة الفضائية (Cordoba TV)" },
    location: { en: "Spain", ar: "إسبانيا" },
  },
  {
    id: "exp-tv-host",
    period: { en: "2004 – Present", ar: "2004 – الحاضر" },
    title: { en: "Producer & TV Host", ar: "منتج ومقدم برامج تلفزيونية" },
    organization: {
      en: "Al Nahar TV, Eqraa TV, EL NADA UAE, Alkhalijya KSA",
      ar: "قناة النهار، قناة اقرأ، قناة الندى الإمارات، قناة الخليجية السعودية",
    },
    location: { en: "Egypt · UAE · KSA", ar: "مصر · الإمارات · السعودية" },
  },
  {
    id: "exp-lavie",
    period: { en: "2004 – 2007", ar: "2004 – 2007" },
    title: { en: "Producer & TV Host", ar: "منتج ومقدم برامج" },
    organization: { en: "La Vie TV", ar: "قناة La Vie TV" },
    location: { en: "France", ar: "فرنسا" },
  },
];

// Services confirmed from official pro-media.net & Pro Media portfolio.pdf
export const PROMEDIA_SERVICES: {
  id: string;
  index: string;
  title: BilingualText;
  description: BilingualText;
}[] = [
  {
    id: "media-production",
    index: "01",
    title: { en: "Media & Film Production", ar: "الإنتاج الإعلامي والسينمائي" },
    description: {
      en: "End-to-end commercial, documentary, and short-form film production from creative concept through post-production.",
      ar: "إنتاج متكامل للأفلام الإعلانية والوثائقية والقصيرة بدءاً من الفكرة الإبداعية وحتى المونتاج النهائي.",
    },
  },
  {
    id: "creative-direction",
    index: "02",
    title: { en: "Creative Direction & Editing", ar: "الإخراج الإبداعي والموشن جرافيك" },
    description: {
      en: "Visual storytelling, script development, cinematography, editing, visual effects, and motion graphics.",
      ar: "صياغة الرؤية البصرية وكتابة السيناريو والتصوير والمونتاج والمؤثرات البصرية والموشن جرافيك.",
    },
  },
  {
    id: "tv-digital-shows",
    index: "03",
    title: { en: "TV & Digital Shows", ar: "البرامج التلفزيونية والرقمية" },
    description: {
      en: "Program production, presentation, and distribution for Arab and international satellite and digital channels.",
      ar: "إنتاج وتقديم البرامج التلفزيونية والرقمية وتوزيعها على القنوات الفضائية والمنصات العربية والدولية.",
    },
  },
  {
    id: "advertising",
    index: "04",
    title: { en: "Advertising & Brand Campaigns", ar: "الإعلانات والحملات التجارية" },
    description: {
      en: "Commercial video production and paid social media advertising designed for regional and international brands.",
      ar: "إنتاج الإعلانات التجارية والحملات الممولة المصممة للعلامات التجارية الإقليمية والدولية.",
    },
  },
  {
    id: "podcast-production",
    index: "05",
    title: { en: "Podcast Production", ar: "إنتاج البودكاست" },
    description: {
      en: "Multi-camera 4K studio recording, sound engineering, and visual episode packaging for founders and public figures.",
      ar: "تصوير متعدد الكاميرات بجودة 4K وهندسة صوتية وإخراج بصري متكامل لبرامج البودكاست.",
    },
  },
  {
    id: "personal-branding",
    index: "06",
    title: { en: "Personal Branding", ar: "بناء الهوية الشخصية" },
    description: {
      en: "Strategic positioning, content architecture, and digital presence management for experts, executives, and creators.",
      ar: "بناء التموضع الاستراتيجي وصناعة المحتوى وإدارة الحضور الرقمي للخبراء ورواد الأعمال وصناع المحتوى.",
    },
  },
  {
    id: "event-coverage",
    index: "07",
    title: { en: "Event Coverage & Conferences", ar: "تغطية الفعاليات والمؤتمرات" },
    description: {
      en: "Conference organization, multi-camera coverage, highlight films, and satellite broadcast coordination.",
      ar: "تنظيم المؤتمرات والتغطية البصرية متعددة الكاميرات وإنتاج أفلام التوثيق والبث الفضائي.",
    },
  },
  {
    id: "social-management",
    index: "08",
    title: { en: "Social Media Management", ar: "إدارة منصات التواصل الاجتماعي" },
    description: {
      en: "Content publishing, platform growth strategy, and creator ecosystem management across the Middle East.",
      ar: "إدارة النشر واستراتيجيات النمو الرقمي وإدارة شبكة تضم أكثر من 500 صانع محتوى ومؤثر في الشرق الأوسط.",
    },
  },
];

// Verified YouTube show catalog from elhagan-web.pages.dev/shows (25 programs · 488+ episodes)
export const YOUTUBE_SHOWS_ARCHIVE: {
  id: string;
  title: BilingualText;
  episodes: number;
  category: BilingualText;
  url: string;
}[] = [
  {
    id: "tabasam",
    title: { en: "Tabasam", ar: "تبسم" },
    episodes: 95,
    category: { en: "Human Stories", ar: "قصص إنسانية" },
    url: "https://www.youtube.com/playlist?list=PLYVpECjdY_0Qm__5MDs9cfGfvoNCqGeBU",
  },
  {
    id: "confession-chair",
    title: { en: "The Confession Chair", ar: "كرسي الاعتراف" },
    episodes: 75,
    category: { en: "Candid Interviews", ar: "حوارات صريحة" },
    url: "https://www.youtube.com/playlist?list=PLYVpECjdY_0QYxg5R40TYRW9QOlQJBJ5c",
  },
  {
    id: "el-mosafrati",
    title: { en: "El Mosafrati", ar: "المسافراتي" },
    episodes: 51,
    category: { en: "Travel & Culture", ar: "سفر وثقافات" },
    url: "https://www.youtube.com/playlist?list=PLYVpECjdY_0TtYPgM4SrKWvJYzo00BauK",
  },
  {
    id: "voice-from-within",
    title: { en: "Voice from Within", ar: "صوت من الداخل" },
    episodes: 32,
    category: { en: "Human Stories", ar: "قصص إنسانية" },
    url: "https://www.youtube.com/@MohamedElhagan",
  },
  {
    id: "haganiyat",
    title: { en: "Haganiyat", ar: "هجّانيات" },
    episodes: 27,
    category: { en: "Reflections", ar: "خواطر ومقالات مرئية" },
    url: "https://www.youtube.com/@MohamedElhagan",
  },
  {
    id: "demagh-media",
    title: { en: "Demagh Media", ar: "دماغ ميديا" },
    episodes: 21,
    category: { en: "Media & Industry", ar: "صناعة الإعلام" },
    url: "https://www.youtube.com/@MohamedElhagan",
  },
  {
    id: "shokran",
    title: { en: "Shokran", ar: "شكراً" },
    episodes: 9,
    category: { en: "Social Impact", ar: "مبادرات مجتمعية" },
    url: "https://www.youtube.com/playlist?list=PLYVpECjdY_0S4M_-0CnJ9AOmtog9V1m5b",
  },
  {
    id: "el-mosafrati-paris",
    title: { en: "El Mosafrati 2 — Paris", ar: "المسافراتي 2 — باريس" },
    episodes: 9,
    category: { en: "Travel & Culture", ar: "سفر وثقافات" },
    url: "https://www.youtube.com/@MohamedElhagan",
  },
  {
    id: "el-torkaya",
    title: { en: "El Torkaya", ar: "التركاية" },
    episodes: 9,
    category: { en: "Media Craft", ar: "أسرار الصنعة" },
    url: "https://www.youtube.com/@MohamedElhagan",
  },
];
