import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/projects", "/contact"].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
