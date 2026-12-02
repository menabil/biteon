import { HomeLanding } from "@/components/home/HomeLanding";
import { siteConfig } from "@/constants/site";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Biteon | Fresh Restaurant Menu, Reservations & Online Ordering",
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return <HomeLanding />;
}
