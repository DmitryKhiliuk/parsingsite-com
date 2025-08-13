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
            // Редиректы пропавших страниц из поисковой выдачи

            {
                source: '/product/parser-ozon-ru)',
                destination: '/product/parser-ozon-ru',
                permanent: true
            },
            {
                source: '/product/parser-ozon-ru%29',
                destination: '/product/parser-ozon-ru',
                permanent: true
            },
            {
                source: '/product/parser-wildberries-ru-2.',
                destination: '/product/parser-wildberries-ru-2',
                permanent: true
            },
            {
                source: '/product/parser-wildberries-ru-2)',
                destination: '/product/parser-wildberries-ru-2',
                permanent: true
            },
            {
                source: '/blog/8204',
                destination: '/blog/ii-na-strazhe-i-pod-podozreniem-gde-zakanchivaetsya-bezopasnost-i-nachinaetsya-slezhka',
                permanent: true
            },
            {
                source: '/blog/categories/261?per_page=9',
                destination: '/blog/categories/iskusstvennyj-intelekt',
                permanent: true
            },
            {
                source: '/blog/8208',
                destination: '/blog/na-shag-vperedi-kak-analitika-operezhaet-rynok',
                permanent: true
            },
            {
                source: '/blog/8243',
                destination: '/blog/kogda-ii-lechit-stroit-i-uchit-5-realnyh-sposobov-kak-algoritmy-podtolknuli-evoljuciju',
                permanent: true
            },
            {
                source: '/product/parser-allautoparts-ru)',
                destination: '/product/parser-allautoparts-ru',
                permanent: true
            },
            {
                source: '/catalogSearch/281?type=undefined&category=undefined&categoryId=undefined',
                destination: '/product/parser-dok-ua',
                permanent: true
            },
            {
                source: '/blog/6885',
                destination: '/blog/kogda-ii-oshibaetsya-samye-zabavnye-i-opasnye-fejly-nejrosetej',
                permanent: true
            },
            {
                source: '/product-tag/286',
                destination: '/product-tag/mebel',
                permanent: true
            },
            {
                source: '/blog/8196',
                destination: '/blog/pogruzites-v-budushhee-s-ii-resheniya-kotorye-menyajut-realnost',
                permanent: true
            },
            {
                source: '/blog/713',
                destination: '/blog/parsing-dannyh-chto-eto-takoe-i-dlya-chego-on-ispolzuetsya',
                permanent: true
            },
            {
                source: '/product/parser-autostels-ru)',
                destination: '/product/parser-autostels-ru',
                permanent: true
            },
            {
                source: '/product-tag/287',
                destination: '/product-tag/otzyvy',
                permanent: true
            },
            {
                source: '/product/parser-srotas24-co-uk)',
                destination: '/product/parser-srotas24-co-uk',
                permanent: true
            },
            {
                source: '/catalogSearch/443?type=tags&category=%D0%91%D0%BE%D0%BA%D1%81%D1%8B&categoryId=118',
                destination: '/product/parser-es-auto-ru',
                permanent: true
            },
            {
                source: '/blog/5637',
                destination: '/blog/rol-parsinga-v-fintech-kak-dannye-pomogajut-analizirovat-finansovye-rynki',
                permanent: true
            },
            {
                source: '/product/bot-wildberries-ru%29',
                destination: '/product/bot-wildberries-ru',
                permanent: true
            },
            {
                source: '/catalogSearch/1248?type=categories&category=%D0%9C%D0%B0%D1%80%D0%BA%D0%B5%D1%82%D0%BF%D0%BB%D0%B5%D0%B9%D1%81%D1%8B&categoryId=83',
                destination: '/product/parser-kazanexpress-ru',
                permanent: true
            },
            {
                source: '/catalogSearch/1164?type=categories&category=%D0%91%D0%B0%D0%B7%D1%8B%20%D0%BA%D0%BE%D0%BC%D0%BF%D0%B0%D0%BD%D0%B8%D0%B9&categoryId=61',
                destination: '/product/parsing-deal-by',
                permanent: true
            },
            {
                source: '/catalogSearch/1243?type=categories&category=%D0%9F%D1%80%D0%BE%D0%B8%D0%B7%D0%B2%D0%BE%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D0%B8&categoryId=70',
                destination: '/product/parser-ecoyurus-ru',
                permanent: true
            },
            {
                source: '/product/parser-froza-ru)',
                destination: '/product/parser-froza-ru',
                permanent: true
            },
            {
                source: '/catalogSearch/964?type=categories&category=%D0%9F%D1%80%D0%BE%D0%B8%D0%B7%D0%B2%D0%BE%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D0%B8&categoryId=70',
                destination: '/product/parser-kvt-su',
                permanent: true
            },
            {
                source: '/blog/tags/268?per_page=9',
                destination: '/product/parser-kvt-su',
                permanent: true
            },
            {
                source: '/blog/categories/267?per_page=9',
                destination: '/product/parser-kvt-su',
                permanent: true
            },
            {
                source: '/product-tag/301',
                destination: '/product-tag/novosti',
                permanent: true
            },
            {
                source: '/blog/categories/233?per_page=9',
                destination: '/blog/categories/napolnenie',
                permanent: true
            },
            {
                source: '/blog/1917?type=categories&category=%D0%92%D1%81%D0%B5%20%D0%BA%D0%B0%D1%82%D0%B5%D0%B3%D0%BE%D1%80%D0%B8%D0%B8&categoryId=all',
                destination: 'https://parsingsite.ru/blog/categories/all',
                permanent: true
            },
            {
                source: '/product-category/medicinskie-kliniki',
                destination: 'https://parsingsite.ru/product-tag/vrachi',
                permanent: true
            },
            {
                source: '/product/parser-autoeuro-ru',
                destination: 'https://parsingsite.ru/product/autoeuro-ru',
                permanent: true
            },
            {
                source: '/product-category/ozon',
                destination: 'https://parsingsite.ru/product/parser-ozon-ru',
                permanent: true
            },
            {
                source: '/product-category/avito',
                destination: 'https://parsingsite.ru/product/parser-avito-ru',
                permanent: true
            },
            {
                source: '/product-category/wildberries',
                destination: 'https://parsingsite.ru/product/parser-wildberries-ru-2',
                permanent: true
            },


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
            },
//  Новые редиректы
            // Редиректы для блога
            {
                source: '/blog/categories/280',
                destination: '/blog/categories/captcha',
                permanent: true
            },
            {
                source: '/blog/categories/1',
                destination: '/blog/categories/uncategorized',
                permanent: true
            },
            {
                source: '/blog/categories/273',
                destination: '/blog/categories/vpn',
                permanent: true
            },
            {
                source: '/blog/categories/278',
                destination: '/blog/categories/web-prilozheniya',
                permanent: true
            },
            {
                source: '/blog/categories/262',
                destination: '/blog/categories/wildberries-bot',
                permanent: true
            },
            {
                source: '/blog/categories/275',
                destination: '/blog/categories/ii',
                permanent: true
            },
            {
                source: '/blog/categories/303',
                destination: '/blog/categories/instrumenty',
                permanent: true
            },
            {
                source: '/blog/categories/261',
                destination: '/blog/categories/iskusstvennyj-intelekt',
                permanent: true
            },
            {
                source: '/blog/categories/267',
                destination: '/blog/categories/mobilnye-prilozheniya',
                permanent: true
            },
            {
                source: '/blog/categories/233',
                destination: '/blog/categories/napolnenie',
                permanent: true
            },
            {
                source: '/blog/categories/98',
                destination: '/blog/categories/parsing',
                permanent: true
            },
            {
                source: '/blog/categories/269',
                destination: '/blog/categories/poleznye-programmy',
                permanent: true
            },
            {
                source: '/blog/categories/264',
                destination: '/blog/categories/proksi',
                permanent: true
            },
            {
                source: '/blog/categories/302',
                destination: '/blog/categories/sfery-primeneniya',
                permanent: true
            },
            // теги блога
            {
                source: '/blog/tags/260',
                destination: '/blog/tags/ai-ai',
                permanent: true
            },
            {
                source: '/blog/tags/281',
                destination: '/blog/tags/captcha',
                permanent: true
            },
            {
                source: '/blog/tags/274',
                destination: '/blog/tags/excel',
                permanent: true
            },
            {
                source: '/blog/tags/308',
                destination: '/blog/tags/project-manager',
                permanent: true
            },
            {
                source: '/blog/tags/271',
                destination: '/blog/tags/python',
                permanent: true
            },
            {
                source: '/blog/tags/272',
                destination: '/blog/tags/vpn',
                permanent: true
            },
            {
                source: '/blog/tags/263',
                destination: '/blog/tags/wildberries-bot',
                permanent: true
            },
            {
                source: '/blog/tags/210',
                destination: '/blog/tags/avtozapchasti',
                permanent: true
            },
            {
                source: '/blog/tags/266',
                destination: '/blog/tags/analiz',
                permanent: true
            },
            {
                source: '/blog/tags/212',
                destination: '/blog/tags/analiz-dannyh',
                permanent: true
            },
            {
                source: '/blog/tags/99',
                destination: '/blog/tags/biznes',
                permanent: true
            },
            {
                source: '/blog/tags/314',
                destination: '/blog/tags/veb',
                permanent: true
            },
            {
                source: '/blog/tags/279',
                destination: '/blog/tags/veb-prilozheniya',
                permanent: true
            },
            {
                source: '/blog/tags/252',
                destination: '/blog/tags/goszakupki',
                permanent: true
            },
            {
                source: '/blog/tags/218',
                destination: '/blog/tags/dannye',
                permanent: true
            },
            {
                source: '/blog/tags/193',
                destination: '/blog/tags/izvlechenie-dannyh',
                permanent: true
            },
            {
                source: '/blog/tags/312',
                destination: '/blog/tags/ii',
                permanent: true
            },
            {
                source: '/blog/tags/256',
                destination: '/blog/tags/iskusstvennyj-intellekt',
                permanent: true
            },
            {
                source: '/blog/tags/190',
                destination: '/blog/tags/issledovanie-konkurentov',
                permanent: true
            },
            {
                source: '/blog/tags/191',
                destination: '/blog/tags/issledovanie-rynka',
                permanent: true
            },
            {
                source: '/blog/tags/219',
                destination: '/blog/tags/kak-ih-ispolzovat',
                permanent: true
            },
            {
                source: '/blog/tags/217',
                destination: '/blog/tags/kachestvennye-dannye',
                permanent: true
            },
            {
                source: '/blog/tags/220',
                destination: '/blog/tags/kachestvo-dannyh',
                permanent: true
            },
            {
                source: '/blog/tags/268',
                destination: '/blog/tags/mobilnye-prilozheniya',
                permanent: true
            },
            {
                source: '/blog/tags/225',
                destination: '/blog/tags/monitoring',
                permanent: true
            },
            {
                source: '/blog/tags/241',
                destination: '/blog/tags/napolnenie-sajta',
                permanent: true
            },
            {
                source: '/blog/tags/313',
                destination: '/blog/tags/nejroset',
                permanent: true
            },
            {
                source: '/blog/tags/224',
                destination: '/blog/tags/parser',
                permanent: true
            },
            {
                source: '/blog/tags/187',
                destination: '/blog/tags/parsing',
                permanent: true
            },
            {
                source: '/blog/tags/240',
                destination: '/blog/tags/parsing-2',
                permanent: true
            },
            {
                source: '/blog/tags/277',
                destination: '/blog/tags/parsing-dannyh',
                permanent: true
            },
            {
                source: '/blog/tags/100',
                destination: '/blog/tags/parsing-i-biznes',
                permanent: true
            },
            {
                source: '/blog/tags/192',
                destination: '/blog/tags/perenos-dannyh',
                permanent: true
            },
            {
                source: '/blog/tags/255',
                destination: '/blog/tags/programmy-dlya-parsinga',
                permanent: true
            },
            {
                source: '/blog/tags/265',
                destination: '/blog/tags/proksi',
                permanent: true
            },
            {
                source: '/blog/tags/311',
                destination: '/blog/tags/razrabotka',
                permanent: true
            },
            {
                source: '/blog/tags/189',
                destination: '/blog/tags/sbor-dannyh',
                permanent: true
            },
            {
                source: '/blog/tags/211',
                destination: '/blog/tags/statistika',
                permanent: true
            },
            {
                source: '/blog/tags/194',
                destination: '/blog/tags/chto-takoe-parsing',
                permanent: true
            },
            {
                source: '/blog/tags/270',
                destination: '/blog/tags/effiktivnost',
                permanent: true
            },
            // посты блога
            {
                source: '/blog/8243',
                destination: '/blog/kogda-ii-lechit-stroit-i-uchit-5-realnyh-sposobov-kak-algoritmy-podtolknuli-evoljuciju',
                permanent: true
            },
            {
                source: '/blog/8239',
                destination: '/blog/cifrovoj-chertjozh-kak-parsing-pomogaet-arhitektoram-schityvat-gorod-kak-kod',
                permanent: true
            },
            {
                source: '/blog/8233',
                destination: '/blog/bez-prava-na-oshibku-kak-ii-menyaet-medicinu-i-zastavlyaet-pereuchivatsya-vrachej',
                permanent: true
            },
            {
                source: '/blog/8196',
                destination: '/blog/pogruzites-v-budushhee-s-ii-resheniya-kotorye-menyajut-realnost',
                permanent: true
            },
            {
                source: '/blog/8208',
                destination: '/blog/na-shag-vperedi-kak-analitika-operezhaet-rynok',
                permanent: true
            },
            {
                source: '/blog/8204',
                destination: '/blog/ii-na-strazhe-i-pod-podozreniem-gde-zakanchivaetsya-bezopasnost-i-nachinaetsya-slezhka',
                permanent: true
            },
            {
                source: '/blog/8197',
                destination: '/blog/smotri-v-chuzhuju-korzinu-chto-parsing-rasskazhet-o-strategii-konkurenta',
                permanent: true
            },
            {
                source: '/blog/8164',
                destination: '/blog/ceny-ostatki-spros-parsing-prevrashhaet-haos-rynka-v-gotovye-resheniya',
                permanent: true
            },
            {
                source: '/blog/8161',
                destination: '/blog/umnee-nas-kak-ii-uzhe-prinimaet-resheniya-za-ljudej-i-my-etogo-ne-zamechaem',
                permanent: true
            },
            {
                source: '/blog/8153',
                destination: '/blog/obretjot-li-ii-kontrol-strahi-kotorye-my-pryachem-za-progressom',
                permanent: true
            },
            {
                source: '/blog/6940',
                destination: '/blog/ii-v-rukah-zloumyshlennikov-kak-algoritmy-mogut-unichtozhit-vashu-zhizn',
                permanent: true
            },
            {
                source: '/blog/6935',
                destination: '/blog/kak-parsery-razrushajut-biznes-skrytye-riski-i-ugrozy',
                permanent: true
            },
            {
                source: '/blog/6927',
                destination: '/blog/parsing-dannyh-ot-prostyh-skriptov-do-vysokonagruzhennyh-sistem',
                permanent: true
            },
            {
                source: '/blog/6923',
                destination: '/blog/obuchenie-nejrosetej-na-bolshih-dannyh-gde-vzyat-i-kak-obrabotat-informaciju',
                permanent: true
            },
            {
                source: '/blog/6916',
                destination: '/blog/nash-kejs-sekret-uspeha-na-zzap',
                permanent: true
            },
            {
                source: '/blog/6913',
                destination: '/blog/chto-vazhnee-dlya-razrabotchika-skorost-ili-kachestvo',
                permanent: true
            },
            {
                source: '/blog/6909',
                destination: '/blog/samye-neobychnye-sposoby-ispolzovaniya-parsinga-o-kotoryh-vy-ne-znali',
                permanent: true
            },
            {
                source: '/blog/6904',
                destination: '/blog/razrabotchik-odinochka-ili-komanda-chto-effektivnee',
                permanent: true
            },
            {
                source: '/blog/6900',
                destination: '/blog/pochemu-90-koda-pishetsya-dlya-ljudej-a-ne-dlya-mashin',
                permanent: true
            },
            {
                source: '/blog/6897',
                destination: '/blog/ii-i-deepfake-oruzhie-budushhego-ili-instrument-obmana',
                permanent: true
            },
            {
                source: '/blog/6893',
                destination: '/blog/on-detektiv-smozhet-li-iskusstvennyj-razum-raskryvat-prestupleniya',
                permanent: true
            },
            {
                source: '/blog/6888',
                destination: '/blog/parsim-marketplejsy-bez-bana-rotaciya-proksi-imitaciya-povedeniya-i-obhod-antibotov',
                permanent: true
            },
            {
                source: '/blog/6885',
                destination: '/blog/kogda-ii-oshibaetsya-samye-zabavnye-i-opasnye-fejly-nejrosetej',
                permanent: true
            },
            {
                source: '/blog/6558',
                destination: '/blog/hitrosti-parsinga-kak-sledit-za-obnovleniem-tovarov-ne-zahodya-na-sajt',
                permanent: true
            },
            {
                source: '/blog/6461',
                destination: '/blog/parsing-slozhnyh-resursov-obhod-kapchi-dinamicheskij-kontent-i-rabota-s-api',
                permanent: true
            },
            {
                source: '/blog/6458',
                destination: '/blog/generativnye-ii-modeli-trendy-vozmozhnosti-i-primery-ispolzovaniya',
                permanent: true
            },
            {
                source: '/blog/5829',
                destination: '/blog/kak-chatgpt-mozhet-sozdavat-problemy-dlya-izdatelej',
                permanent: true
            },
            {
                source: '/blog/5820',
                destination: '/blog/parsing-i-bolshie-dannye-hranilishha-dlya-ii-i-analitika',
                permanent: true
            },
            {
                source: '/blog/5817',
                destination: '/blog/kejc-sbor-dannyh-s-sajta-farfetch-com',
                permanent: true
            },
            {
                source: '/blog/5768',
                destination: '/blog/karera-project-manager',
                permanent: true
            },
            {
                source: '/blog/5637',
                destination: '/blog/rol-parsinga-v-fintech-kak-dannye-pomogajut-analizirovat-finansovye-rynki',
                permanent: true
            },
            {
                source: '/blog/5634',
                destination: '/blog/parsing-dannyh-dlya-otslezhivaniya-novyh-zakonov-monitoring-izmenenij-v-normativnyh-aktah',
                permanent: true
            },
            {
                source: '/blog/3719',
                destination: '/blog/pochemu-kompanii-obespechivajut-bolshe-nadezhnosti-chem-frilansery',
                permanent: true
            },
            {
                source: '/blog/3716',
                destination: '/blog/kak-postroit-prilozhenie-dlya-parsinga-ot-idei-do-realizacii',
                permanent: true
            },
            {
                source: '/blog/3703',
                destination: '/blog/juridicheskie-aspekty-parsinga-chto-mozhno-a-chto-nelzya',
                permanent: true
            },
            {
                source: '/blog/3699',
                destination: '/blog/parsing-dlya-startapov-kak-pravilno-nachat-i-izbezhat-oshibok',
                permanent: true
            },
            {
                source: '/blog/3695',
                destination: '/blog/monitoring-cen-na-avto-i-zapchasti-cherez-parsing-sekrety-optimizacii',
                permanent: true
            },
            {
                source: '/blog/3434',
                destination: '/blog/api-vs-parsing-kakoj-metod-sbora-dannyh-vybrat-dlya-vashih-zadach',
                permanent: true
            },
            {
                source: '/blog/3031',
                destination: '/blog/parsing',
                permanent: true
            },
            {
                source: '/blog/2979',
                destination: '/blog/kak-ispolzovat-selenium-dlya-parsinga-dinamicheskih-veb-stranic',
                permanent: true
            },
            {
                source: '/blog/2970',
                destination: '/blog/parsing-dannyh-insajderskie-sovety-i-trjuki',
                permanent: true
            },
            {
                source: '/blog/2965',
                destination: '/blog/parsing-dannyh-v-nedvizhimosti-kak-najti-luchshie-investicionnye-vozmozhnosti',
                permanent: true
            },
            {
                source: '/blog/2006',
                destination: '/blog/captcha',
                permanent: true
            },
            {
                source: '/blog/1966',
                destination: '/blog/veb-prilozheniya',
                permanent: true
            },
            {
                source: '/blog/1929',
                destination: '/blog/eeee-v-parseengye-dannih-2023',
                permanent: true
            },
            {source: '/blog/1917', destination: '/blog/excel', permanent: true},
            {
                source: '/blog/1913',
                destination: '/blog/7-lovushyek-parseenga-ee-mastyerstvo-eeh-obhoda',
                permanent: true
            },
            {
                source: '/blog/1874',
                destination: '/blog/byesplatniyi-vpn-vs-platniyi-vpn',
                permanent: true
            },
            {
                source: '/blog/1875',
                destination: '/blog/python',
                permanent: true
            },
            {
                source: '/blog/1831',
                destination: '/blog/parseeng-mobeelnih-preelozhyeneeyi',
                permanent: true
            },
            {
                source: '/blog/1816',
                destination: '/blog/luchsheeye-sovyeti-po-eeskusstvyennomu-ee-myehaneechyeskomu-analeezu-v-2023-godu',
                permanent: true
            },
            {
                source: '/blog/1809',
                destination: '/blog/top-3-instrumentov-dlya-analiza-proksi-serverov-dlya-novichkov-i-professionalov',
                permanent: true
            },
            {
                source: '/blog/1781',
                destination: '/blog/10-sfyer-gdye-parseeng-nye-prosto-polyezyen-no-ee-byeskonyechno-krut',
                permanent: true
            },
            {
                source: '/blog/1772',
                destination: '/blog/wildberries-bot',
                permanent: true
            },
            {
                source: '/blog/1768',
                destination: '/blog/16-ai-insrumentov',
                permanent: true
            },
            {
                source: '/blog/1747',
                destination: '/blog/top-7-programm-dlya-parsinga-2023',
                permanent: true
            },
            {
                source: '/blog/1722',
                destination: '/blog/goszakupki-kak-uvelichit-shansy-na-pobedu-i-minimizirovat-riski-s-pomoshhju-avtomaticheskogo-sbora-dannyh',
                permanent: true
            },
            {
                source: '/blog/1452',
                destination: '/blog/strong-parsit-samim-ili-priobresti-programmu-na-zakaz-strong',
                permanent: true
            },
            {
                source: '/blog/1397',
                destination: '/blog/strong-parsing-7-voprosov-strong',
                permanent: true
            },
            {
                source: '/blog/1283',
                destination: '/blog/4-sposoba-napolnenie-sajta-kontentom',
                permanent: true
            },
            {
                source: '/blog/1191',
                destination: '/blog/parser-vydachi-emex-ru-originalnyh-zapchastej-s-posledujushhej-obrabotkoj-dannyh',
                permanent: true
            },
            {
                source: '/blog/1138',
                destination: '/blog/7-shagov-parsinga-kotorye-vy-dolzhny-znat',
                permanent: true
            },
            {
                source: '/blog/1118',
                destination: '/blog/parsing-avtozapchastej-i-kak-eto-ispolzovat',
                permanent: true
            },
            {
                source: '/blog/1109',
                destination: '/blog/kak-nahodit-novye-kriptovaljuty-dlya-pokupki',
                permanent: true
            },
            {
                source: '/blog/1085',
                destination: '/blog/kak-pomogaet-analiz-dannyh-parsing-na-rynke-avtozapchastej',
                permanent: true
            },
            {
                source: '/blog/1035',
                destination: '/blog/5-pokazatelej-kachestvennyh-dannyh-kotorym-sleduet-udelit-prioritetnoe-vnimanie',
                permanent: true
            },
            {
                source: '/blog/1013',
                destination: '/blog/vsjo-pro-analiz-dannyh-parsing',
                permanent: true
            },
            {
                source: '/blog/994',
                destination: '/blog/statistika-cen-na-avtozapchasti-v-2022-godu',
                permanent: true
            },
            {
                source: '/blog/713',
                destination: '/blog/parsing-dannyh-chto-eto-takoe-i-dlya-chego-on-ispolzuetsya',
                permanent: true
            },
            {
                source: '/blog/711',
                destination: '/blog/nuzhen-li-malomu-biznesu-ispolzovat-parsing',
                permanent: true
            },
            {
                source: '/blog/706',
                destination: '/blog/kak-ispolzovat-poluchennye-dannye-v-biznese',
                permanent: true
            },
            {
                source: '/blog/696',
                destination: '/blog/4-sposoba-parsinga-v-issledovanie-konkurentov',
                permanent: true
            },
            {
                source: '/blog/1',
                destination: '/blog/kak-parsing-ispolzujut-v-biznese',
                permanent: true
            },
            // Редиректы для категорий продуктов

            {
                source: '/product-category/60',
                destination: '/product-category/avto',
                permanent: true
            },
            {
                source: '/product-category/61',
                destination: '/product-category/bazy-kompaniy',
                permanent: true
            },
            {
                source: '/product-category/243',
                destination: '/product-category/bukmekerskie-kompanii',
                permanent: true
            },
            {
                source: '/product-category/79',
                destination: '/product-category/dom-ofis',
                permanent: true
            },
            {
                source: '/product-category/80',
                destination: '/product-category/doski-obyavleniy',
                permanent: true
            },
            {
                source: '/product-category/207',
                destination: '/product-category/instrumenty',
                permanent: true
            },
            {
                source: '/product-category/304',
                destination: '/product-category/internet-magaziny',
                permanent: true
            },
            {
                source: '/product-category/307',
                destination: '/product-category/avtokatalog',
                permanent: true
            },
            {
                source: '/product-category/309',
                destination: '/product-category/original-catalog',
                permanent: true
            },
            {
                source: '/product-category/83',
                destination: '/product-category/marketpleysy',
                permanent: true
            },
            {
                source: '/product-category/198',
                destination: '/product-category/mebel',
                permanent: true
            },
            {
                source: '/product-category/305',
                destination: '/product-category/nedvizhimost',
                permanent: true
            },
            {
                source: '/product-category/222',
                destination: '/product-category/programma',
                permanent: true
            },
            {
                source: '/product-category/70',
                destination: '/product-category/proizvoditeli',
                permanent: true
            },
            {
                source: '/product-category/246',
                destination: '/product-category/sudy',
                permanent: true
            },
            {
                source: '/product-category/310',
                destination: '/product-category/supermarkety',
                permanent: true
            },
            // Редиректы для тегов продуктов
            {
                source: '/product-tag/213',
                destination: '/product-tag/avtozapchasti',
                permanent: true
            },
            {
                source: '/product-tag/142',
                destination: '/product-tag/baza-dannyh',
                permanent: true
            },
            {
                source: '/product-tag/283',
                destination: '/product-tag/bazy',
                permanent: true
            },
            {
                source: '/product-tag/254',
                destination: '/product-tag/bot',
                permanent: true
            },
            {
                source: '/product-tag/205',
                destination: '/product-tag/vrachi',
                permanent: true
            },
            {
                source: '/product-tag/137',
                destination: '/product-tag/dom-i-dacha',
                permanent: true
            },
            {
                source: '/product-tag/284',
                destination: '/product-tag/dom-ofis',
                permanent: true
            },
            {
                source: '/product-tag/113',
                destination: '/product-tag/doski-obyavlenij',
                permanent: true
            },
            {
                source: '/product-tag/138',
                destination: '/product-tag/instrumenty',
                permanent: true
            },
            {
                source: '/product-tag/231',
                destination: '/product-tag/internet-magazin',
                permanent: true
            },
            {
                source: '/product-tag/111',
                destination: '/product-tag/marketplejs',
                permanent: true
            },
            {
                source: '/product-tag/286',
                destination: '/product-tag/mebel',
                permanent: true
            },
            {
                source: '/product-tag/306',
                destination: '/product-tag/nedvizhimost',
                permanent: true
            },
            {
                source: '/product-tag/301',
                destination: '/product-tag/novosti',
                permanent: true
            },
            {
                source: '/product-tag/285',
                destination: '/product-tag/odezhda',
                permanent: true
            },
            {
                source: '/product-tag/287',
                destination: '/product-tag/otzyvy',
                permanent: true
            },
            {
                source: '/product-tag/97',
                destination: '/product-tag/programmy',
                permanent: true
            },
            {
                source: '/product-tag/299',
                destination: '/product-tag/produkty-pitaniya',
                permanent: true
            },
            {
                source: '/product-tag/244',
                destination: '/product-tag/stavki-na-sport',
                permanent: true
            },
            {
                source: '/product-tag/247',
                destination: '/product-tag/sudebnye-dela',
                permanent: true
            },
            {
                source: '/product-tag/248',
                destination: '/product-tag/tovary',
                permanent: true
            },
            {
                source: '/product-tag/133',
                destination: '/product-tag/hozyajstvennye-tovary',
                permanent: true
            },
            {
                source: '/product-tag/253',
                destination: '/product-tag/ceny',
                permanent: true
            },
            // Редиректы для продуктов

            {
                source: '/product/7359',
                destination: '/product/',
                permanent: true
            },
            {
                source: '/product/6410',
                destination: '/product/vangraaf',
                permanent: true
            },
            {
                source: '/product/6388',
                destination: '/product/parser-avito-ru-nedvizhimost',
                permanent: true
            },
            {
                source: '/product/6341',
                destination: '/product/parser-about-uou-outlet',
                permanent: true
            },
            {
                source: '/product/6329',
                destination: '/product/zalando-lounge',
                permanent: true
            },
            {
                source: '/product/5788',
                destination: '/product/autorus-ru',
                permanent: true
            },
            {
                source: '/product/4233',
                destination: '/product/4233',
                permanent: true
            },
            {
                source: '/product/4229',
                destination: '/product/parser-immobiliare-it',
                permanent: true
            },
            {
                source: '/product/4221',
                destination: '/product/parser-ashan-ru',
                permanent: true
            },
            {
                source: '/product/4176',
                destination: '/product/parser-lifemart-ru',
                permanent: true
            },
            {
                source: '/product/4168',
                destination: '/product/parser-kuper-ru',
                permanent: true
            },
            {
                source: '/product/4161',
                destination: '/product/parser-yarcheplus-ru',
                permanent: true
            },
            {
                source: '/product/4155',
                destination: '/product/parser-liniya-ru',
                permanent: true
            },
            {
                source: '/product/4148',
                destination: '/product/parser-metro-ru',
                permanent: true
            },
            {
                source: '/product/4142',
                destination: '/product/parser-okmarket-ru',
                permanent: true
            },
            {
                source: '/product/4135',
                destination: '/product/parser-lenta-com',
                permanent: true
            },
            {
                source: '/product/3791',
                destination: '/product/parser-parts-major-auto-ru',
                permanent: true
            },
            {
                source: '/product/3722',
                destination: '/product/parser-cian-ru',
                permanent: true
            },
            {
                source: '/product/3345',
                destination: '/product/parser-vk-novosti',
                permanent: true
            },
            {
                source: '/product/3338',
                destination: '/product/monitoring-produktov-pitaniya-s-pomoshhju-parsinga',
                permanent: true
            },
            {
                source: '/product/3321',
                destination: '/product/parser-megamarket-ru',
                permanent: true
            },
            {
                source: '/product/3311',
                destination: '/product/parser-edadil-ru',
                permanent: true
            },
            {
                source: '/product/3303',
                destination: '/product/parser-aliexspress-ru',
                permanent: true
            },
            {
                source: '/product/3295',
                destination: '/product/parser-perekrjostok-ru',
                permanent: true
            },
            {
                source: '/product/3287',
                destination: '/product/parser-pyatjorochka-ru',
                permanent: true
            },
            {
                source: '/product/3279',
                destination: '/product/parser-magnit-ru',
                permanent: true
            },
            {
                source: '/product/3269',
                destination: '/product/parser-vkusvill-ru',
                permanent: true
            },
            {
                source: '/product/3260',
                destination: '/product/parser-yandeks-lavka-ru',
                permanent: true
            },
            {
                source: '/product/3234',
                destination: '/product/parser-tmparts-ru',
                permanent: true
            },
            {
                source: '/product/3235',
                destination: '/product/parser-autotrade-ru',
                permanent: true
            },
            {
                source: '/product/3227',
                destination: '/product/parser-armtek-ru',
                permanent: true
            },
            {
                source: '/product/2896',
                destination: '/product/parser-absel-ru',
                permanent: true
            },
            {
                source: '/product/2893',
                destination: '/product/parser-autostels-ru',
                permanent: true
            },
            {
                source: '/product/2886',
                destination: '/product/parser-autokontinent-ru',
                permanent: true
            },
            {
                source: '/product/2882',
                destination: '/product/parser-allautoparts-ru',
                permanent: true
            },
            {
                source: '/product/2876',
                destination: '/product/parser-itrade-forum-auto-ru',
                permanent: true
            },
            {
                source: '/product/2028',
                destination: '/product/autoeuro-ru',
                permanent: true
            },
            {
                source: '/product/2022',
                destination: '/product/avtoto',
                permanent: true
            },
            {
                source: '/product/1821',
                destination: '/product/autopiter',
                permanent: true
            },
            {
                source: '/product/1790',
                destination: '/product/parser-srotas24-co-uk',
                permanent: true
            },
            {
                source: '/product/1732',
                destination: '/product/bot-wildberries-ru',
                permanent: true
            },
            {
                source: '/product/1700',
                destination: '/product/parser-komus-ru',
                permanent: true
            },
            {
                source: '/product/1674',
                destination: '/product/parser-ozon-ru',
                permanent: true
            },
            {
                source: '/product/1668',
                destination: '/product/parser-avito-ru-monitoring-prodvizheniya',
                permanent: true
            },
            {
                source: '/product/1663',
                destination: '/product/parser-vseinstrumenti-ru',
                permanent: true
            },
            {
                source: '/product/1648',
                destination: '/product/parser-eshop-elite-ua',
                permanent: true
            },
            {
                source: '/product/1641',
                destination: '/product/parser-froza-ru',
                permanent: true
            },
            {
                source: '/product/1523',
                destination: '/product/parser-rrr-it',
                permanent: true
            },
            {
                source: '/product/1516',
                destination: '/product/parser-winline',
                permanent: true
            },
            {
                source: '/product/1513',
                destination: '/product/parser-pinnacle',
                permanent: true
            },
            {
                source: '/product/1501',
                destination: '/product/parser-nj-betmgm-com',
                permanent: true
            },
            {
                source: '/product/1473',
                destination: '/product/parser-wildberries-ru-2',
                permanent: true
            },
            {
                source: '/product/1472',
                destination: '/product/parser-kad-arbitr-ru',
                permanent: true
            },
            {
                source: '/product/1461',
                destination: '/product/parser-motopoland-com-ua',
                permanent: true
            },
            {
                source: '/product/1456',
                destination: '/product/parser-fedresurs-ru',
                permanent: true
            },
            {
                source: '/product/1334',
                destination: '/product/parser-bankrot-fedresurs-ru',
                permanent: true
            },
            {
                source: '/product/1327',
                destination: '/product/parser-profi-ru',
                permanent: true
            },
            {
                source: '/product/1316',
                destination: '/product/parser-avto1-by',
                permanent: true
            },
            {
                source: '/product/1248',
                destination: '/product/parser-kazanexpress-ru',
                permanent: true
            },
            {
                source: '/product/1243',
                destination: '/product/parser-ecoyurus-ru',
                permanent: true
            },
            {
                source: '/product/1239',
                destination: '/product/parser-asos-com',
                permanent: true
            },
            {
                source: '/product/1200',
                destination: '/product/parser-net-a-porter-com',
                permanent: true
            },
            {
                source: '/product/1167',
                destination: '/product/parser-originalov-emex-ru',
                permanent: true
            },
            {
                source: '/product/1164',
                destination: '/product/parsing-deal-by',
                permanent: true
            },
            {
                source: '/product/1132',
                destination: '/product/parser-zoon-ru',
                permanent: true
            },
            {
                source: '/product/1127',
                destination: '/product/parser-tvoypaket-ru',
                permanent: true
            },
            {
                source: '/product/1126',
                destination: '/product/parser-farfetch-com',
                permanent: true
            },
            {
                source: '/product/1031',
                destination: '/product/parser-mytheresa-com',
                permanent: true
            },
            {
                source: '/product/1020',
                destination: '/product/parser-artplast-ru',
                permanent: true
            },
            {
                source: '/product/976',
                destination: '/product/parser-doc-ua',
                permanent: true
            },
            {
                source: '/product/964',
                destination: '/product/parser-kvt-su',
                permanent: true
            },
            {
                source: '/product/961',
                destination: '/product/parser-territory-sna',
                permanent: true
            },
            {
                source: '/product/955',
                destination: '/product/parser-zaberi-by',
                permanent: true
            },
            {
                source: '/product/915',
                destination: '/product/parser-onliner-by',
                permanent: true
            },
            {
                source: '/product/511',
                destination: '/product/parsing-tripadvisor-ru',
                permanent: true
            },
            {
                source: '/product/506',
                destination: '/product/parser-vertical-ru',
                permanent: true
            },
            {
                source: '/product/500',
                destination: '/product/parser-a-cab-ru',
                permanent: true
            },
            {
                source: '/product/485',
                destination: '/product/parser-sntinvest-ru',
                permanent: true
            },
            {
                source: '/product/444',
                destination: '/product/parser-officemag-ru',
                permanent: true
            },
            {
                source: '/product/443',
                destination: '/product/parser-es-auto-ru',
                permanent: true
            },
            {
                source: '/product/412',
                destination: '/product/parser-wildberries-ru',
                permanent: true
            },
            {
                source: '/product/303',
                destination: '/product/parser-avito-ru',
                permanent: true
            },
            {
                source: '/product/292',
                destination: '/product/parser-mobile-de',
                permanent: true
            },
            {
                source: '/product/286',
                destination: '/product/parser-exist-ru',
                permanent: true
            },
            {
                source: '/product/281',
                destination: '/product/parser-dok-ua',
                permanent: true
            },
            {
                source: '/product/268',
                destination: '/product/parser-zzap-ru',
                permanent: true
            },
            {
                source: '/product/258',
                destination: '/product/parser-adeo-pro',
                permanent: true
            },
            {
                source: '/product/251',
                destination: '/product/parser-shate-m-by',
                permanent: true
            },
            {
                source: '/product/227',
                destination: '/product/parser-stparts-ru',
                permanent: true
            }

        ];
    }


}