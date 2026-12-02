import { RegistrationExperience } from "@/components/auth/RegistrationExperience";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Create an Account | Biteon",
  description: "Create a Biteon account to manage your orders and reservations.",
  path: "/register",
  noIndex: true,
});

export default function RegisterPage() {
  return <RegistrationExperience />;
}
