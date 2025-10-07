/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://www.poomrapeesecurity.com',
  generateRobotsTxt: true, // We have a custom one, but this is good practice
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: '/admin' },
    ],
    additionalSitemaps: [
      'https://www.poomrapeesecurity.com/sitemap.xml',
    ],
  },
  exclude: ['/admin', '/admin/*'],
};