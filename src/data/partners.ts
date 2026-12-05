import type { BilingualText } from "./verified-profile";

export interface BrandPartner {
  id: string;
  name: BilingualText;
  sector: BilingualText;
  logo: string;
}

// All 20 logos extracted directly from Mohamed Elhagan Portfolio 2.pdf (Page 8 — SUCCESS PARTNERS)
export const SUCCESS_PARTNERS: BrandPartner[] = [
  {
    id: "al-jazeera",
    name: { en: "Al Jazeera", ar: "شبكة الجزيرة" },
    sector: { en: "Broadcast Media", ar: "إعلام وبث فضائي" },
    logo: "/assets/brands/al-jazeera.png",
  },
  {
    id: "aj-plus",
    name: { en: "AJ+", ar: "AJ+" },
    sector: { en: "Digital Media", ar: "إعلام رقمي" },
    logo: "/assets/brands/aj-plus.png",
  },
  {
    id: "rotana",
    name: { en: "Rotana", ar: "روتانا" },
    sector: { en: "Entertainment & Broadcast", ar: "ترفيه وبث فضائي" },
    logo: "/assets/brands/rotana.png",
  },
  {
    id: "mbc-group",
    name: { en: "MBC Group", ar: "مجموعة MBC" },
    sector: { en: "Broadcast Media", ar: "إعلام وبث فضائي" },
    logo: "/assets/brands/mbc-group.png",
  },
  {
    id: "al-nahar",
    name: { en: "Al Nahar TV", ar: "قناة النهار" },
    sector: { en: "Television Network", ar: "شبكة تلفزيونية" },
    logo: "/assets/brands/al-nahar.png",
  },
  {
    id: "dubai-sports",
    name: { en: "Dubai Sports", ar: "دبي الرياضية" },
    sector: { en: "Sports Broadcast", ar: "بث رياضي" },
    logo: "/assets/brands/dubai-sports.png",
  },
  {
    id: "tabasam",
    name: { en: "Tabasam", ar: "تبسم" },
    sector: { en: "Social Media Production", ar: "إنتاج رقمي" },
    logo: "/assets/brands/tabasam.png",
  },
  {
    id: "almentor",
    name: { en: "almentor", ar: "المنتور (almentor)" },
    sector: { en: "EdTech", ar: "التعليم الرقمي" },
    logo: "/assets/brands/almentor.png",
  },
  {
    id: "iraq-cmc",
    name: { en: "Communications & Media Commission — Iraq", ar: "هيئة الإعلام والاتصالات — العراق" },
    sector: { en: "Public Institution", ar: "مؤسسة حكومية" },
    logo: "/assets/brands/iraq-cmc.png",
  },
  {
    id: "qatar-moi",
    name: { en: "Ministry of Interior — State of Qatar", ar: "وزارة الداخلية — دولة قطر" },
    sector: { en: "Government Institution", ar: "مؤسسة حكومية" },
    logo: "/assets/brands/qatar-moi.png",
  },
  {
    id: "iraq-youth-sport",
    name: { en: "Ministry of Youth & Sport — Iraq", ar: "وزارة الشباب والرياضة — العراق" },
    sector: { en: "Government Institution", ar: "مؤسسة حكومية" },
    logo: "/assets/brands/iraq-youth-sport.png",
  },
  {
    id: "pepsi",
    name: { en: "Pepsi", ar: "بيبسي" },
    sector: { en: "Global Consumer Brand", ar: "علامة عالمية" },
    logo: "/assets/brands/pepsi.png",
  },
  {
    id: "nestle",
    name: { en: "Nestlé", ar: "نستله" },
    sector: { en: "Global Consumer Brand", ar: "علامة عالمية" },
    logo: "/assets/brands/nestle.png",
  },
  {
    id: "alameed-coffee",
    name: { en: "Alameed Coffee Kuwait", ar: "بن العميد الكويتي" },
    sector: { en: "Food & Beverage", ar: "أغذية ومشروبات" },
    logo: "/assets/brands/alameed-coffee.png",
  },
  {
    id: "five-roosters",
    name: { en: "5 Roosters Fried Chicken", ar: "5 Roosters" },
    sector: { en: "Hospitality & Dining", ar: "مطاعم وضيافة" },
    logo: "/assets/brands/five-roosters.png",
  },
  {
    id: "hesas-masr",
    name: { en: "Hesas Masr", ar: "حصص مصر" },
    sector: { en: "Education", ar: "التعليم" },
    logo: "/assets/brands/hesas-masr.png",
  },
  {
    id: "blue-view",
    name: { en: "Blue View", ar: "بلو فيو (Blue View)" },
    sector: { en: "Hospitality", ar: "ضيافة" },
    logo: "/assets/brands/blue-view.png",
  },
  {
    id: "il-campo",
    name: { en: "Il Campo", ar: "إل كامبو (Il Campo)" },
    sector: { en: "Lifestyle & Hospitality", ar: "ضيافة وترفيه" },
    logo: "/assets/brands/il-campo.png",
  },
  {
    id: "nour-el-hayat",
    name: {
      en: "Prof. Dr. Abdel Latif Sweilam — Nour El Hayat Hospital",
      ar: "أ.د. عبد اللطيف سويلم — مستشفى نور الحياة للخصوبة",
    },
    sector: { en: "Healthcare", ar: "الرعاية الصحية" },
    logo: "/assets/brands/nour-el-hayat.png",
  },
  {
    id: "hali-digital",
    name: { en: "Hali Digital", ar: "هالي ديجيتال (Hali Digital)" },
    sector: { en: "Digital Agency", ar: "إعلام رقمي" },
    logo: "/assets/brands/hali-digital.png",
  },
];
