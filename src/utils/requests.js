const OAuth = require("oauth-1.0a");
const crypto = require("crypto");


const URL = 'https://wp.parsingsite.ru'

const HOST = `${URL}/wp-json/wc/v3`
const WP = `${URL}/wp-json/wp/v2`

const oauth = new OAuth({
    consumer: {
        key: 'ck_2b29dc0675bd7e8580f87c975bf0abc7ed2cf94a',
        secret: 'cs_eb98bf78ee9ff45dbcf17b140c98dfac06f3dafc',
    },
    signature_method: 'HMAC-SHA1',
    hash_function(base_string, key) {
        return crypto
            .createHmac('sha1', key)
            .update(base_string)
            .digest('base64');
    },
});

async function getBlogPosts() {

    const url = `${WP}/posts?per_page=100`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

async function getBlogCategories() {

    const url = `${WP}/categories?per_page=100`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

async function getBlogTags() {

    const url = `${WP}/tags?per_page=100`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

async function getProductCategories() {
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {

        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query: `query ProductsCategories {
                productCategories(where: {hideEmpty: true}, first: 100) {
                    nodes {
                        databaseId
                        name
                        count
                        slug
                    }
                }
            }`
        }),
    })
    const res = await response.json();

    return res.data.productCategories.nodes;
}

async function getProductTags(slug) {

    const url = `${URL}/graphql`


    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));


    const query = `query ProductsTitleForTags {
        productTags(where: {include: ${slug}}) {
            nodes {
                seo {
                    title
                    metaDesc
                }
                name
            }
        }
    }`

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query
        }),

    })

    const res = await response.json();

    return res.data.productTags.nodes[0];
}

async function getProduct() {

    const url = `${HOST}/products?per_page=100`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    return response.json()
}

async function getCases() {

    const url = `${WP}/cases?per_page=100`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

async function getAiItems() {

    const url = `${WP}/ai-service?acf_format=standard`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

module.exports = {
    getBlogPosts,
    getBlogCategories,
    getBlogTags,
    getProductCategories,
    getProduct,
    getProductTags,
    getCases,
    getAiItems
};