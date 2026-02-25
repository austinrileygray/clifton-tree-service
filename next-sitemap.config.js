/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://clifton-tree-service.com',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  changefreq: 'weekly',
  priority: 0.7,
  exclude: ['/thank-you', '/job-application'],
  robotsTxtOptions: {
    additionalSitemaps: [],
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/thank-you', '/job-application'],
      },
    ],
  },
  transform: async (config, path) => {
    // Custom priority for important pages
    let priority = config.priority;
    let changefreq = config.changefreq;

    if (path === '/') {
      priority = 1.0;
      changefreq = 'daily';
    } else if (path === '/contact' || path === '/free-estimate') {
      priority = 0.9;
      changefreq = 'weekly';
    } else if (path.startsWith('/tree-services')) {
      priority = 0.8;
      changefreq = 'weekly';
    } else if (path.startsWith('/service-areas')) {
      priority = 0.8;
      changefreq = 'monthly';
    } else if (path.startsWith('/blog')) {
      priority = 0.7;
      changefreq = 'weekly';
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
};
