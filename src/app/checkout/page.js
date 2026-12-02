import { CheckoutExperience } from "@/components/checkout/CheckoutExperience";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Checkout & Order Confirmation | Biteon",
  description:
    "Review your Biteon order, choose delivery or pickup, and enter the details needed to complete checkout.",
  path: "/checkout",
  noIndex: true,
});

export default function CheckoutPage() {
  return <CheckoutExperience />;
}
