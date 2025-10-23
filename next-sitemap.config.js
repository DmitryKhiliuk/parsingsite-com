const {
    getBlogPosts,
    getBlogCategories,
    getBlogTags,
    getCases,
    getProductCategories,
    getProductTags,
    getProduct,
    getAiItems
} = require("./src/utils/requests");

/** @type {import('next-sitemap').IConfig} */
const siteUrl = 'https://parsingsite.ru';

module.exports = {
    siteUrl,
    generateRobotsTxt: false,
    exclude: [
        '/_not-found',
        '/auth',
        '/registration',
        '/private',
        '/private/finance',
        '/private/main',
        '/private/support',
        '/blog/categories',
        '/blog/tags',
        '/product-category',
        '/product-tag',
        '/product'
    ],
    transform: async (config, path) => ({
        loc: path,
        changefreq: 'weekly',
        priority: path === '/' ? 1.0 : 0.7,
        lastmod: new Date().toISOString(),
    }),
    additionalPaths: async (config) => {
        const paths = [];
        const now = new Date().toISOString();
        const defaultMeta = {
            changefreq: 'weekly',
            priority: 0.7,
            lastmod: now
        };

        // 🧱 Статические страницы
        const staticPaths = [
            '/',
            '/about',
            '/contacts',
            '/monitoring-cen',
            '/parsingceny',
            '/servicesAI',
            '/servicesAutoParts',
            '/servicesMobile',
            '/servicesParsing',
            '/servicesWeb',
            '/shop',
            '/blog/categories/all?per_page=100',
            '/cases'
        ];

        staticPaths.forEach((path) => {
            paths.push({
                loc: path,
                ...defaultMeta
            });
        });

        // Блог-посты
        const posts = await getBlogPosts();
        posts.forEach((post) => {
            paths.push({
                loc: `/blog/${post.slug}`,
                ...defaultMeta
            });
        });

        // Категории блога
        const categories = await getBlogCategories();
        categories.forEach((cat) => {
            paths.push({
                loc: `/blog/categories/${cat.slug}`,
                ...defaultMeta
            });
        });

        // Теги блога
        const tags = await getBlogTags();
        tags.forEach((tag) => {
            paths.push({
                loc: `/blog/tags/${tag.slug}`,
                ...defaultMeta
            });
        });

        // Кейсы
        const cases = await getCases();
        Object.keys(cases[0].acf.cases).forEach((c) => {
            paths.push({
                loc: `/cases/${c}`,
                ...defaultMeta
            });
        });

        //ИИ

        const ai = await getAiItems();
        Object.values(ai[0].acf.section_2.cards_buttons).forEach((c) => {
            paths.push({
                loc: `/servicesAI/${c.slug}`,
                ...defaultMeta
            });
        });

        // Категории продуктов
        const productCategories = await getProductCategories();
        productCategories.forEach((cat) => {
            paths.push({
                loc: `/product-category/${cat.slug}`,
                ...defaultMeta
            });
        });

        // Продукты
        const products = await getProduct();
        products.forEach((product) => {
            paths.push({
                loc: `/product/${product.slug}`,
                ...defaultMeta
            });
        });

        // Теги продуктов
        const uniqueTagSlugs = new Set(
            products.flatMap((product) => product.tags?.map((tag) => tag.slug) || [])
        );
        uniqueTagSlugs.forEach((id) => {
            paths.push({
                loc: `/product-tag/${id}`,
                ...defaultMeta
            });
        });

        return paths;
    },
};

