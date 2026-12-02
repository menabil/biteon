import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Admin Dashboard | Biteon",
  description: "Biteon Restaurant Management Portal — orders, menu, bookings, and metrics.",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return <AdminDashboard />;
}
