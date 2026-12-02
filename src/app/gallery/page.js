import { GalleryExperience } from "@/components/gallery/GalleryExperience";
import { Container } from "@/components/ui/Container";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Photo Gallery | Biteon",
  description:
    "Explore photos of Biteon's restaurant ambiance, signature dishes, desserts, and kitchen.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="subpage-hero">
        <Container>
          <span className="hero-eyebrow">
            <i className="ri-image-line" aria-hidden="true" />
            A look inside Biteon
          </span>
          <h1>
            The Biteon <span>Gallery</span>.
          </h1>
          <p>Explore our dining room, signature dishes, and kitchen at work.</p>
        </Container>
      </section>
      <GalleryExperience />
    </>
  );
}
