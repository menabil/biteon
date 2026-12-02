import { ExploreMenu } from "@/components/home/ExploreMenu";

export const metadata = {
  title: { absolute: "Our Menu | Biteon" },
  description: "Explore Biteon's dishes, ingredients, and signature favorites.",
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    url: "/menu",
  },
};

export default function MenuPage() {
  return <ExploreMenu />;
}
