import { ExploreMenu } from "@/components/home/ExploreMenu";
import { Container } from "@/components/ui/Container";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Biteon Restaurant Menu | Fresh Dishes & Favorites",
  description:
    "Browse Biteon's menu of freshly prepared dishes, explore ingredients, and find your next restaurant favorite.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <section className="subpage-hero">
        <Container>
          <span className="hero-eyebrow">
            <i className="ri-restaurant-line" aria-hidden="true" />
            Fresh from our kitchen
          </span>
          <h1>
            Browse the <span>Biteon menu</span>.
          </h1>
          <p>Find freshly prepared dishes and signature favorites for every meal.</p>
        </Container>
      </section>
      <ExploreMenu />
    </>
  );
}
