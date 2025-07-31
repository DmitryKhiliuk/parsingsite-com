import {WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";

export async function getDataForBlog(category: string, count: string) {

    const urlCat = `${WP}/posts?categories=${category}&per_page=${count}&status=publish`
    const emptyUrl = `${WP}/posts?per_page=${count}&status=publish`
    const url = category === 'all' ? emptyUrl : urlCat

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

    const countHead = response.headers.get('X-Wp-Total')

    const json = await response.json()

    return [json, countHead]
}

export async function getCategoryForBlog(category: string) {

    const url = `${WP}/categories?slug=${category}`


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

export async function getDataPageForBlog() {

    const url = `${WP}/blog`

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

export async function getPost(slug) {

    const url = `${WP}/posts?slug=${slug}`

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

export async function getDataPageForBlogSEO() {

    const url = `${WP}/blog?_fields=acf.seo`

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