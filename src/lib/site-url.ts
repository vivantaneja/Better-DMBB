// Keep share images, robots and sitemap on the fan site's own origin.
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://dmbb.vivantaneja.com",
).origin;
