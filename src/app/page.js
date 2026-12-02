import { HomeLanding } from "@/components/home/HomeLanding";
import { siteConfig } from "@/constants/site";

export const metadata = {
  title: {
    absolute: "Biteon | Fresh Restaurant Menu, Reservations & Online Ordering",
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
  },
};

export default function HomePage() {
  return <HomeLanding />;
}
