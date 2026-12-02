import { UserDashboard } from "@/components/dashboard/UserDashboard";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "User Dashboard | Biteon",
  description: "View your Biteon food orders and table bookings.",
  path: "/dashboard",
  noIndex: true,
});

export default function DashboardPage() {
  return <UserDashboard />;
}
