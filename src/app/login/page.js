import { LoginExperience } from "@/components/auth/LoginExperience";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Sign In | Biteon",
  description: "Sign in to your Biteon account with your email and password.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return <LoginExperience />;
}
