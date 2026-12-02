import { siteConfig } from "@/constants/site";

const openGraphImage = "/opengraph-image";

export function createPageMetadata({ title, description, path, noIndex = false }) {
  return {
    title: { absolute: title },
    description,
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
            googleBot: {
              index: false,
              follow: false,
            },
          },
        }
      : {
          alternates: {
            canonical: path,
          },
        }),
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: openGraphImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} - ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [openGraphImage],
    },
  };
}
