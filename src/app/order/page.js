import { Suspense } from "react";
import { OrderExperience } from "@/components/order/OrderExperience";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Order Food Online | Biteon",
  description:
    "Choose dishes from the Biteon menu and prepare an online order for delivery or pickup.",
  path: "/order",
  noIndex: true,
});

async function OrderRouteContent({ searchParams }) {
  const params = await searchParams;
  const initialSearch = typeof params.search === "string" ? params.search : "";

  return <OrderExperience initialSearch={initialSearch} />;
}

export default function OrderPage({ searchParams }) {
  return (
    <Suspense fallback={<div className="order-loading" role="status">Loading the menu...</div>}>
      <OrderRouteContent searchParams={searchParams} />
    </Suspense>
  );
}
