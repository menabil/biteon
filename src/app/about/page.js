import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Chefs } from "@/components/home/Chefs";
import { SafeImage } from "@/components/ui/SafeImage";
import { foodImages } from "@/constants/images";
import { AboutContent } from "@/components/about/AboutContent";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "About Us | Biteon",
  description:
    "Discover Biteon's story, kitchen values, and the people behind our fresh, thoughtful dining experience in Dhaka.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutContent />;
}
