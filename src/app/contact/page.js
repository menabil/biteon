import { ContactExperience } from "@/components/contact/ContactExperience";

export const metadata = {
  title: { absolute: "Contact Us | Biteon" },
  description:
    "Get in touch with Biteon restaurant for table inquiries, private catering, feedback, or directions.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    url: "/contact",
  },
};

export default function ContactPage() {
  return <ContactExperience />;
}
