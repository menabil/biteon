import { RegistrationExperience } from "@/components/auth/RegistrationExperience";

export const metadata = {
  title: { absolute: "Register | Biteon" },
  description: "Create a Biteon account to manage your orders and reservations.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return <RegistrationExperience />;
}
