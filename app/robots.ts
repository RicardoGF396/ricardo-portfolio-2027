import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/* Served at /robots.txt. Everything is public and indexable — this is a
 * portfolio, the whole point is to be found — so the only real job here is
 * pointing crawlers at the sitemap.
 *
 * The one exception is /record, the screen-recording stage. The page carries
 * its own noindex, which is what actually keeps it out of an index; this line
 * just saves a crawler the fetch. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/en/record", "/es/record"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
