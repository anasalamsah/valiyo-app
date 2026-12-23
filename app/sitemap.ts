import type { MetadataRoute } from "next";
import { company, navigation } from "@/config/company";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navigation.map(({ href }) => href), "/kids", "/privacy", "/terms"].map((path) => ({
    url: new URL(path, company.url).href,
  }));
}
