import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata = {
  title: { absolute: "Admin Dashboard | Biteon" },
  description: "Biteon Restaurant Management Portal — orders, menu, bookings, and metrics.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
