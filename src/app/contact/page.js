import { ContactExperience } from "@/components/contact/ContactExperience";
import { createPageMetadata } from "@/lib/seoMetadata";

export const metadata = createPageMetadata({
  title: "Contact Us | Biteon",
  description:
    "Contact Biteon in Dhaka for table inquiries, restaurant details, feedback, and help with your visit.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactExperience />;
}
