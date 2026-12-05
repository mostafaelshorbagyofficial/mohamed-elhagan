import type { BilingualText } from "./verified-profile";

export type ProjectCategory =
  | "documentaries"
  | "advertisements"
  | "tv-programs"
  | "music-videos"
  | "social-media"
  | "events";

export interface PortfolioProject {
  id: string;
  category: ProjectCategory;
  title: BilingualText;
  subtitle?: BilingualText;
  description: BilingualText;
  image: string;
  mediaUrl?: string;
  mediaPlatform?: "vimeo" | "youtube" | "facebook";
  credit: BilingualText;
  sourceDoc: string;
  featured?: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // ================= DOCUMENTARIES =================
  {
    id: "wogoh-shawky",
    category: "documentaries",
    title: { en: "Wogoh Shawky", ar: "وجوه شوقي" },
    subtitle: { en: "Cultural Documentary", ar: "فيلم وثائقي ثقافي" },
    description: {
      en: "A cinematic documentary portrait featured in Mohamed Elhagan's personal production portfolio and ProMedia archive.",
      ar: "عمل وثائقي سينمائي يوثّق ملامح إنسانية وثقافية، ضمن مختارات الإخراج والإنتاج لمحمد الهجان وبروميديا.",
    },
    image: "/assets/documentaries/wogoh-shawky.png",
    mediaUrl: "https://vimeo.com/302573154",
    mediaPlatform: "vimeo",
    credit: { en: "Production & Creative Direction", ar: "الإنتاج والإخراج الإبداعي" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P2) & Pro Media portfolio.pdf (P11)",
    featured: true,
  },
  {
    id: "naguib-elrihany",
    category: "documentaries",
    title: { en: "Naguib Elrihany — Philosopher of Laughter", ar: "نجيب الريحاني — فيلسوف الضحك" },
    subtitle: { en: "Biographical Documentary", ar: "وثائقي سيرة ذاتية" },
    description: {
      en: "Biographical documentary celebrating the artistic legacy of Egyptian theatre and cinema icon Naguib Elrihany.",
      ar: "فيلم وثائقي يتناول المسيرة الفنية والإنسانية لرائد المسرح والسينما المصرية نجيب الريحاني (فيلسوف الضحك).",
    },
    image: "/assets/documentaries/naguib-elrihany.png",
    mediaUrl: "https://vimeo.com/302214809",
    mediaPlatform: "vimeo",
    credit: { en: "Production & Creative Direction", ar: "الإنتاج والإخراج الإبداعي" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P2) & Pro Media portfolio.pdf (P11)",
    featured: true,
  },
  {
    id: "bmw-kuwait-30-years",
    category: "documentaries",
    title: { en: "BMW Kuwait — 30 Years", ar: "BMW الكويت — 30 عاماً" },
    subtitle: { en: "Heritage Brand Documentary", ar: "وثائقي تاريخي لعلامة تجارية" },
    description: {
      en: "Commemorative documentary chronicling three decades of BMW's presence and heritage in Kuwait since 1986.",
      ar: "فيلم وثائقي يستعرض ثلاثة عقود من تاريخ وحضور علامة BMW في دولة الكويت منذ عام 1986.",
    },
    image: "/assets/documentaries/bmw-kuwait-30-years.png",
    mediaUrl: "https://vimeo.com/303164352",
    mediaPlatform: "vimeo",
    credit: { en: "Direction & Production (ProMedia)", ar: "الإخراج والإنتاج (ProMedia)" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P2) & Pro Media portfolio.pdf (P13)",
    featured: true,
  },

  // ================= ADVERTISEMENTS =================
  {
    id: "almentor-ad",
    category: "advertisements",
    title: { en: "almentor Commercial Campaign", ar: "حملة منصة المنتور (almentor)" },
    subtitle: { en: "EdTech Brand Film", ar: "فيلم إعلاني لمنصة تعليمية" },
    description: {
      en: "Narrative-driven commercial film produced for almentor, the leading Arab online learning platform.",
      ar: "فيلم إعلاني سردي أُنتج لصالح منصة المنتور (almentor) الرائدة في التعليم الإلكتروني بالعالم العربي.",
    },
    image: "/assets/advertisements/almentor-ad.png",
    mediaUrl: "https://vimeo.com/533097636",
    mediaPlatform: "vimeo",
    credit: { en: "Creative Direction & Production", ar: "الإخراج الإبداعي والإنتاج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P3) & Pro Media portfolio.pdf (P12)",
    featured: true,
  },
  {
    id: "maserati-ad",
    category: "advertisements",
    title: { en: "Maserati Commercial", ar: "إعلان مازيراتي (Maserati)" },
    subtitle: { en: "Luxury Automotive Film", ar: "فيلم إعلاني للسيارات الفاخرة" },
    description: {
      en: "Cinematic luxury automotive campaign showcasing the Maserati lineup in atmospheric dusk lighting.",
      ar: "حملة إعلانية سينمائية لسيارات مازيراتي الفاخرة بإضاءة درامية وتكوين بصري راقٍ.",
    },
    image: "/assets/advertisements/maserati-ad.png",
    mediaUrl: "https://vimeo.com/303163833",
    mediaPlatform: "vimeo",
    credit: { en: "Commercial Production (ProMedia)", ar: "إنتاج إعلاني (ProMedia)" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P3) & Pro Media portfolio.pdf (P12)",
    featured: true,
  },
  {
    id: "alameed-coffee-ad",
    category: "advertisements",
    title: { en: "Alameed Coffee Kuwait", ar: "إعلان بن العميد الكويتي" },
    subtitle: { en: "Regional F&B Commercial", ar: "إعلان تجاري إقليمي" },
    description: {
      en: "Cultural storytelling commercial produced for Alameed Coffee Kuwait.",
      ar: "إعلان تجاري بطابع اجتماعي وثقافي أصيل أُنتج لصالح علامة بن العميد الكويتي.",
    },
    image: "/assets/advertisements/alameed-coffee-ad.png",
    mediaUrl: "https://vimeo.com/303154645",
    mediaPlatform: "vimeo",
    credit: { en: "Creative Direction & Production", ar: "الإخراج الإبداعي والإنتاج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P3) & Pro Media portfolio.pdf (P13)",
    featured: true,
  },
  {
    id: "jaguar-ad",
    category: "advertisements",
    title: { en: "Jaguar Commercial", ar: "إعلان جاكوار (Jaguar)" },
    subtitle: { en: "Luxury Automotive — Kuwait", ar: "سيارات فاخرة — الكويت" },
    description: {
      en: "Sleek automotive commercial produced through ProMedia Production House.",
      ar: "فيلم إعلاني لسيارات جاكوار من إنتاج شركة بروميديا للإنتاج الإعلامي.",
    },
    image: "/assets/advertisements/jaguar-ad.jpg",
    mediaUrl: "https://vimeo.com/303163007",
    mediaPlatform: "vimeo",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P12)",
  },
  {
    id: "bmw-mini-ad",
    category: "advertisements",
    title: { en: "BMW / MINI 3 Door Campaign", ar: "حملة BMW / MINI 3 Door" },
    subtitle: { en: "Automotive Launch Film", ar: "فيلم إطلاق سيارات" },
    description: {
      en: "High-contrast studio automotive spot produced for BMW & MINI 3 Door.",
      ar: "فيلم إعلاني استوديو بتباين سينمائي لإطلاق سيارة MINI 3 Door التابعة لمجموعة BMW.",
    },
    image: "/assets/advertisements/bmw-mini-ad.jpg",
    mediaUrl: "https://vimeo.com/303161973",
    mediaPlatform: "vimeo",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P13)",
  },
  {
    id: "hesas-masr-ad",
    category: "advertisements",
    title: { en: "Hesas Masr Campaign", ar: "إعلان منصة حصص مصر" },
    subtitle: { en: "Education Platform Commercial", ar: "حملة منصة تعليمية" },
    description: {
      en: "Commercial production for the Hesas Masr national digital education platform.",
      ar: "إنتاج إعلاني لمنصة حصص مصر التعليمية الرقمية.",
    },
    image: "/assets/advertisements/hesas-masr-ad.jpg",
    mediaUrl: "https://vimeo.com/529991509",
    mediaPlatform: "vimeo",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P13)",
  },
  {
    id: "il-campo-ad",
    category: "advertisements",
    title: { en: "Il Campo Commercial", ar: "إعلان إل كامبو (Il Campo)" },
    subtitle: { en: "Lifestyle & Hospitality", ar: "الضيافة وأسلوب الحياة" },
    description: {
      en: "Vibrant lifestyle commercial film produced for Il Campo.",
      ar: "فيلم إعلاني يحتفي بالتجربة العائلية وأسلوب الحياة لصالح علامة Il Campo.",
    },
    image: "/assets/advertisements/il-campo-ad.jpg",
    mediaUrl: "https://vimeo.com/363307885",
    mediaPlatform: "vimeo",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P14)",
  },
  {
    id: "dukkan-bazza-ad",
    category: "advertisements",
    title: { en: "Dukkan Bazza", ar: "إعلان دكان بزة" },
    subtitle: { en: "Retail & Consumer Brand", ar: "إعلان تجاري للمنتجات الاستهلاكية" },
    description: {
      en: "Commercial production for Dukkan Bazza featuring relatable everyday storytelling.",
      ar: "فيلم إعلاني لعلامة دكان بزة بأسلوب سردي قريب من الحياة اليومية.",
    },
    image: "/assets/advertisements/dukkan-bazza-ad.jpg",
    mediaUrl: "https://vimeo.com/303166492",
    mediaPlatform: "vimeo",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P14)",
  },
  {
    id: "hadayek-october",
    category: "advertisements",
    title: { en: "Hadayek October Project", ar: "مشروع حدائق أكتوبر العقاري" },
    subtitle: { en: "Real Estate Film", ar: "فيلم تسويقي عقاري" },
    description: {
      en: "On-site architectural and real-estate development film for the Hadayek October Project.",
      ar: "فيلم تسويقي وتوثيقي ميداني لمشروع حدائق أكتوبر للتطوير العقاري.",
    },
    image: "/assets/advertisements/hadayek-october.jpg",
    mediaUrl: "https://vimeo.com/261867923",
    mediaPlatform: "vimeo",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P17)",
  },
  {
    id: "blue-view-ad",
    category: "advertisements",
    title: { en: "Blue View Campaign", ar: "حملة بلو فيو (Blue View)" },
    subtitle: { en: "Hospitality & Dining Reel", ar: "حملة ضيافة ومطاعم" },
    description: {
      en: "Digital campaign reel produced for Blue View hospitality venue.",
      ar: "فيديو دعائي رقمي أُنتج لصالح مطعم ومقهى Blue View.",
    },
    image: "/assets/advertisements/blue-view-ad.jpg",
    mediaUrl: "https://www.facebook.com/reel/1129569301924473",
    mediaPlatform: "facebook",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P18)",
  },
  {
    id: "haleeb-halab-ad",
    category: "advertisements",
    title: { en: "Haleeb Halab Campaign", ar: "حملة حليب حلب" },
    subtitle: { en: "F&B Digital Spot", ar: "إعلان رقمي للمطاعم" },
    description: {
      en: "Short-form commercial reel created for Haleeb Halab.",
      ar: "فيديو ترويجي قصير لصالح علامة حليب حلب.",
    },
    image: "/assets/advertisements/haleeb-halab-ad.jpg",
    mediaUrl: "https://www.facebook.com/reel/259829993619137",
    mediaPlatform: "facebook",
    credit: { en: "ProMedia Production House", ar: "إنتاج ProMedia" },
    sourceDoc: "Pro Media portfolio.pdf (P18)",
  },

  // ================= TV PROGRAMS =================
  {
    id: "origins-of-the-game",
    category: "tv-programs",
    title: { en: "Origins of the Game (Osoul Alle3ba)", ar: "برنامج أصول اللعبة" },
    subtitle: { en: "Television Program", ar: "برنامج تلفزيوني" },
    description: {
      en: "High-concept television program produced with cinematic noir visual language.",
      ar: "برنامج تلفزيوني برؤية إخراجية سينمائية وهوية بصرية مميزة.",
    },
    image: "/assets/tv-programs/origins-of-the-game.png",
    mediaUrl: "https://vimeo.com/317502465",
    mediaPlatform: "vimeo",
    credit: { en: "Production & Creative Direction", ar: "الإنتاج والإخراج الإبداعي" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P4) & Pro Media portfolio.pdf (P15)",
    featured: true,
  },
  {
    id: "in-the-company-of-joseph",
    category: "tv-programs",
    title: { en: "In the Company of Joseph", ar: "في صحبة يوسف عليه السلام" },
    subtitle: { en: "With Sheikh Khaled El-Kheleiwi", ar: "مع الشيخ خالد الخليوي" },
    description: {
      en: "Dramatized cultural and historical television series blending narrative staging with reflective storytelling.",
      ar: "برنامج تلفزيوني ثقافي وتاريخي يجمع بين التمثيل البصري المتقن والسرد القصصي العميق.",
    },
    image: "/assets/tv-programs/in-the-company-of-joseph.png",
    mediaUrl: "https://vimeo.com/229391883",
    mediaPlatform: "vimeo",
    credit: { en: "Production & Direction", ar: "الإنتاج والإخراج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P4) & Pro Media portfolio.pdf (P15)",
    featured: true,
  },
  {
    id: "badr-and-bodour",
    category: "tv-programs",
    title: { en: "Badr & Bodour Cartoon", ar: "مسلسل الكرتون بدر وبدور" },
    subtitle: { en: "Animated Family Series", ar: "مسلسل رسوم متحركة للأطفال" },
    description: {
      en: "Original animated children's television series ('Badr & Bodour and Their Friend Nour').",
      ar: "عمل رسوم متحركة تلفزيوني موجّه للأسرة والطفل بعنوان «بدر وبدور وصاحبتهم نور».",
    },
    image: "/assets/tv-programs/badr-and-bodour.png",
    mediaUrl: "https://vimeo.com/302207965",
    mediaPlatform: "vimeo",
    credit: { en: "Production & Creative Supervision", ar: "الإنتاج والإشراف الإبداعي" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P4)",
    featured: true,
  },

  // ================= MUSIC VIDEOS =================
  {
    id: "kelma-min-andak",
    category: "music-videos",
    title: { en: "Kelma Min Andak — Mai Kassab", ar: "كلمة من عندك — مي كساب" },
    subtitle: { en: "Music Video · ProMedia", ar: "فيديو كليب · إنتاج بروميديا" },
    description: {
      en: "Official music video for Egyptian artist Mai Kassab, produced by ProMedia Production House.",
      ar: "الفيديو كليب الرسمي للفنانة مي كساب من إنتاج شركة بروميديا للإنتاج الإعلامي.",
    },
    image: "/assets/music-videos/kelma-min-andak.jpg",
    mediaUrl: "https://www.youtube.com/watch?v=rErH11OELSI",
    mediaPlatform: "youtube",
    credit: { en: "Creative Direction & Production (ProMedia)", ar: "الإخراج الإبداعي والإنتاج (ProMedia)" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P5) & Pro Media portfolio.pdf (P16)",
    featured: true,
  },
  {
    id: "noori-ahmed-bukhatir",
    category: "music-videos",
    title: { en: "Noori — Ahmed Bukhatir", ar: "نوري — أحمد بوخاطر" },
    subtitle: { en: "Music Video Production", ar: "إنتاج فيديو كليب" },
    description: {
      en: "Visual music production featuring Emirati vocalist Ahmed Bukhatir.",
      ar: "إنتاج بصري وفيديو كليب للفنان والمنشد الإماراتي أحمد بوخاطر.",
    },
    image: "/assets/music-videos/noori-ahmed-bukhatir.jpg",
    mediaUrl: "https://youtu.be/BSn8bb8xUUw",
    mediaPlatform: "youtube",
    credit: { en: "Creative Direction & Production", ar: "الإخراج الإبداعي والإنتاج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P5)",
    featured: true,
  },
  {
    id: "sebha-ala-allah",
    category: "music-videos",
    title: { en: "Sebha Ala Allah — Ahmed Bukhatir", ar: "سيبها على الله — أحمد بوخاطر" },
    subtitle: { en: "Narrative Music Video", ar: "فيديو كليب قصصي" },
    description: {
      en: "Human-centered narrative music video for Ahmed Bukhatir, featured across both personal and ProMedia portfolios.",
      ar: "فيديو كليب إنساني قصصي لأحمد بوخاطر، يجمع بين الإحساس السينمائي والرسالة الاجتماعية.",
    },
    image: "/assets/music-videos/sebha-ala-allah.jpg",
    mediaUrl: "https://www.youtube.com/watch?v=PT-mWFRkeQw",
    mediaPlatform: "youtube",
    credit: { en: "Creative Direction & Production", ar: "الإخراج الإبداعي والإنتاج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P5) & Pro Media portfolio.pdf (P16)",
    featured: true,
  },

  // ================= SOCIAL MEDIA SHOWS =================
  {
    id: "tabasam-im-hungry",
    category: "social-media",
    title: { en: "Tabasam — I'm Hungry Episode", ar: "تبسم — حلقة «أنا جعان»" },
    subtitle: { en: "Humanitarian Social Series · 95 Episodes", ar: "سلسلة إنسانية اجتماعية · 95 حلقة" },
    description: {
      en: "Flagship episode from the widely watched Tabasam series capturing spontaneous acts of empathy and human kindness.",
      ar: "إحدى أبرز حلقات برنامج «تبسم» الاجتماعي الإنساني الذي يوثّق مواقف التكافل والعفوية الإنسانية.",
    },
    image: "/assets/social-media/tabasam-im-hungry.png",
    mediaUrl: "https://www.facebook.com/share/v/1EzJZ9tG7T/",
    mediaPlatform: "facebook",
    credit: { en: "Creator, Host & Director", ar: "الفكرة والتقديم والإخراج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P6) & elhagan-web.pages.dev",
    featured: true,
  },
  {
    id: "confession-chair",
    category: "social-media",
    title: { en: "Confession Chair — Psychological Peace", ar: "كرسي الاعتراف — السلام النفسي" },
    subtitle: { en: "Candid Interview Series · 75 Episodes", ar: "حوارات صريحة · 75 حلقة" },
    description: {
      en: "Intimate monochrome conversation exploring inner peace, vulnerability, and emotional resilience.",
      ar: "حلقة حوارية عميقة بالأبيض والأسود تتناول السلام النفسي والتجارب الإنسانية الصادقة.",
    },
    image: "/assets/social-media/confession-chair.png",
    mediaUrl: "https://www.facebook.com/share/v/17yZ7aquAA/",
    mediaPlatform: "facebook",
    credit: { en: "Creator & Director", ar: "الفكرة والإخراج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P6) & elhagan-web.pages.dev",
    featured: true,
  },
  {
    id: "shokran-homeless",
    category: "social-media",
    title: { en: "Shokran — Homeless in Egypt Episode", ar: "شكراً — حلقة بلا مأوى في مصر" },
    subtitle: { en: "Social Impact Series · 9 Episodes", ar: "سلسلة أثر مجتمعي · 9 حلقات" },
    description: {
      en: "Documentary-style social media episode shedding light on real-life human stories and community solidarity.",
      ar: "حلقة توثيقية مؤثرة ضمن سلسلة «شكراً» تسلّط الضوء على قضايا إنسانية واقعية وروح التكافل.",
    },
    image: "/assets/social-media/shokran-homeless.png",
    mediaUrl: "https://fb.watch/wphd332fH2/",
    mediaPlatform: "facebook",
    credit: { en: "Creator & Director", ar: "الفكرة والإخراج" },
    sourceDoc: "Mohamed Elhagan Portfolio 2.pdf (P6) & elhagan-web.pages.dev",
    featured: true,
  },
];

export interface EventPhoto {
  id: string;
  image: string;
  title: BilingualText;
  caption: BilingualText;
}

// 8 original photographs from Mohamed Elhagan Portfolio 2.pdf (Page 7)
// Dates & institution names omitted where not printed in source PDF
export const EVENTS_GALLERY: EventPhoto[] = [
  {
    id: "event-01",
    image: "/assets/events/event-01-workshop-award.png",
    title: { en: "Recognition & Media Seminar", ar: "تكريم وندوة إعلامية" },
    caption: {
      en: "Certificate presentation during an educational media seminar.",
      ar: "لحظة تكريم وتقديم شهادة تقدير خلال إحدى الندوات الإعلامية.",
    },
  },
  {
    id: "event-02",
    image: "/assets/events/event-02-script-storyboard-lecture.png",
    title: { en: "Script vs. Storyboard Lecture", ar: "محاضرة: الفرق بين الاسكريبت والاستوري بورد" },
    caption: {
      en: "Hands-on storytelling lecture explaining scriptwriting and storyboarding fundamentals.",
      ar: "محاضرة تطبيقية في صناعة السرد البصري والفرق بين السيناريو ولوحة القصة (Storyboard).",
    },
  },
  {
    id: "event-03",
    image: "/assets/events/event-03-camera-training.jpg",
    title: { en: "Practical Camera & Directing Lab", ar: "ورشة التصوير والإخراج العملي" },
    caption: {
      en: "Live camera monitoring during a practical directing and cinematography workshop.",
      ar: "تطبيق عملي أمام الكاميرا ضمن ورش التدريب على الإخراج والتصوير.",
    },
  },
  {
    id: "event-04",
    image: "/assets/events/event-04-certificate-ceremony.jpg",
    title: { en: "Academic & Institutional Honor", ar: "تكريم أكاديمي ومؤسسي" },
    caption: {
      en: "Receiving an honorary certificate following a guest lecture.",
      ar: "تسلّم شهادة تكريم عقب إحدى المحاضرات واللقاءات التدريبية.",
    },
  },
  {
    id: "event-05",
    image: "/assets/events/event-05-together-group.jpg",
    title: { en: "Content Creators Workshop Cohort", ar: "دفعة ورشة صناعة المحتوى" },
    caption: {
      en: "With participants after a collaborative storytelling and production workshop.",
      ar: "صورة جماعية مع المتدربين عقب ورشة عمل تطبيقية في صناعة المحتوى والإنتاج.",
    },
  },
  {
    id: "event-06",
    image: "/assets/events/event-06-auditorium-panel.jpg",
    title: { en: "Auditorium Panel & Public Speaking", ar: "ندوة جماهيرية ومنصة حوارية" },
    caption: {
      en: "Speaking on stage before a full auditorium on media production and digital influence.",
      ar: "مشاركة على المنصة أمام قاعة مكتملة للحديث عن الإنتاج الإعلامي والتأثير الرقمي.",
    },
  },
  {
    id: "event-07",
    image: "/assets/events/event-07-classroom-session.jpg",
    title: { en: "Interactive Media Training Session", ar: "جلسة تدريب إعلامي تفاعلية" },
    caption: {
      en: "Direct mentoring session covering production workflow and on-camera confidence.",
      ar: "جلسة إرشاد وتدريب مباشر حول مراحل الإنتاج وبناء الحضور أمام الكاميرا.",
    },
  },
  {
    id: "event-08",
    image: "/assets/events/event-08-trainees-group.png",
    title: { en: "Graduating Media Trainees", ar: "خريجو الدورات التدريبية الإعلامية" },
    caption: {
      en: "Closing group portrait with aspiring filmmakers, presenters, and content creators.",
      ar: "صورة ختامية مع مجموعة من صناع المحتوى والمواهب الإعلامية الصاعدة.",
    },
  },
];
