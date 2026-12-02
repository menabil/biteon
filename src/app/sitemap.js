import { siteConfig } from "@/constants/site";

const publicRoutes = [
  "/",
  "/about",
  "/menu",
  "/reservation",
  "/chefs",
  "/gallery",
  "/contact",
];

export default function sitemap() {
  return publicRoutes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
  }));
}
