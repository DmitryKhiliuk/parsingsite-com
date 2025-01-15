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
                resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] }, // exclude if *.svg?url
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

}