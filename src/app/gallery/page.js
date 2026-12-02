import { GalleryExperience } from "@/components/gallery/GalleryExperience";

export const metadata = {
  title: { absolute: "Photo Gallery | Biteon" },
  description: "Browse photos of Biteon's dining room, signature dishes, and kitchen.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return <GalleryExperience />;
}
