import { Suspense } from "react";
import OrderTrackingExperience from "@/components/tracking/OrderTrackingExperience";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Order Tracking | Biteon",
  description:
    "Check the latest saved status for your Biteon order using its order ID.",
  path: "/order-tracking",
  noIndex: true,
});

export default function OrderTrackingPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-(--theme-page) dark:bg-(--theme-page)">
          <div className="flex flex-col items-center gap-3">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
            <p className="text-xs font-bold text-ink dark:text-ink">Connecting to GPS dispatch...</p>
          </div>
        </div>
      }
    >
      <OrderTrackingExperience />
    </Suspense>
  );
}
