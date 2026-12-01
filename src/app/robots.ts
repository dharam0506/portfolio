import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://portfolio-dharam0506.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/projects/", "/resume"],
        disallow: ["/login", "/dashboard", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
