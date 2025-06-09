module.exports = {
    webpack(config) {
        // Grab the existing rule that handles SVG imports
        const fileLoaderRule = config.module.rules.find((rule) =>
            rule.test?.test?.('.svg'),
        )

        config.module.rules.push(
            // Reapply the existing rule, but only for svg imports ending in ?url
            {
                ...fileLoaderRule,
                test: /\.svg$/i,
                resourceQuery: /url/, // *.svg?url
            },
            // Convert all other *.svg imports to React components
            {
                test: /\.svg$/i,
                issuer: fileLoaderRule.issuer,
                resourceQuery: {not: [...fileLoaderRule.resourceQuery.not, /url/]}, // exclude if *.svg?url
                use: ['@svgr/webpack'],
            },
        )

        // Modify the file loader rule to ignore *.svg, since we have it handled now.
        fileLoaderRule.exclude = /\.svg$/i

        return config
    },
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'wp.parsingsite.ru',
                port: '',
                pathname: '/wp-content/uploads/**',
            },
            {
                protocol: 'https',
                hostname: 'fusion-universal-assets-production.s3.amazonaws.com',
                port: '',
                pathname: '/file-host/**',
            },
            {
                protocol: 'https',
                hostname: 'avtoit.com',
                port: '',
                pathname: '/upload/iblock/**',
            },
            {
                protocol: 'http',
                hostname: '85.198.110.238:8083',
                port: '',
                pathname: '/**',
            },
        ],
    },

    async redirects() {
        return [
            // Редиректы для медиафайлов WordPress
            {
                source: '/wp-content/uploads/2022/07/Screenshot_1-4.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Screenshot_1-4.png',
                permanent: false
            },
            {
                source: '/servicesAI).',
                destination: '/servicesAI',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/es-auto-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/es-auto-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/STPARTS.RU-rezultat.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/STPARTS.RU-rezultat.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2023/05/Rrr.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2023/05/Rrr.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/vertical-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/vertical-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Onliner-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Onliner-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Adeo-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Adeo-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/09/Spb.tmf-market.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/09/Spb.tmf-market.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Mobile.de_.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Mobile.de_.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/08/Tvoypaket-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/08/Tvoypaket-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2023/02/Motopoland-1-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2023/02/Motopoland-1-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/AgoFilter-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/AgoFilter-600x600.png',
                permanent: false
            },
            // Редирект для страницы продукта
            {
                source: '/product/parser-autopiter-ru',
                destination: '/product/autopiter',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/08/Deal.by_-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/08/Deal.by_-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Sntinvest-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Sntinvest-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Gessmann.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Gessmann.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/JST.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/JST.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Meansoon.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Meansoon.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Emex.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Emex.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/12/Profi-1-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/12/Profi-1-600x600.png',
                permanent: false
            },
            {
                source: '/wp-content/uploads/2022/07/Zzap-600x600.png',
                destination: 'https://wp.parsingsite.ru/wp-content/uploads/2022/07/Zzap-600x600.png',
                permanent: false
            }
        ];
    }


}