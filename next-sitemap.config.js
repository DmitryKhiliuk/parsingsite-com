/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://parsingsite.ru',
  generateRobotsTxt: true, // опционально, можно отключить
  // ...другие опции
}