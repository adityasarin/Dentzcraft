/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://www.dentcraftdentalclinic.com",
  generateRobotsTxt: true,
  sitemapSize: 1000,
  changefreq: "weekly",
  priority: 0.7,
  robotsTxtOptions: {
    additionalSitemaps: [],
    policies: [
      { userAgent: "*", allow: "/" },
      { userAgent: "*", disallow: ["/api/"] },
    ],
  },
  additionalPaths: async (config) => [
    { loc: "/", priority: 1.0, changefreq: "daily" },
    { loc: "/services", priority: 0.9 },
    { loc: "/about", priority: 0.8 },
    { loc: "/contact", priority: 0.8 },
    { loc: "/book-appointment", priority: 0.9 },
    { loc: "/dental-tourism", priority: 0.8 },
    { loc: "/gallery", priority: 0.7 },
    { loc: "/testimonials", priority: 0.7 },
    { loc: "/blog", priority: 0.8 },
  ],
};
