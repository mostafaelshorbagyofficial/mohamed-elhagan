import { buildPageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/HomePage";

export const metadata = buildPageMetadata("ar");

export default function ArabicHomePage() {
  return <HomePage locale="ar" />;
}
