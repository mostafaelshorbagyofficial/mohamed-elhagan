import { buildPageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/HomePage";

export const metadata = buildPageMetadata("en");

export default function EnglishHomePage() {
  return <HomePage locale="en" />;
}
