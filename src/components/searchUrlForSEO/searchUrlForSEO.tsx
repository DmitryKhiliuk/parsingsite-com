import React from 'react';
import {HOST, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";

const URL = 'https://wp.parsingsite.ru'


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

async function getProductTags() {

    const url = `${URL}/graphql`


    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));


    const query = `query ProductsTitleForCategories {
  productTags(where: {hideEmpty: true}, first: 100) {
    nodes {
      databaseId
      slug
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

    return res.data.productTags.nodes;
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


export const SearchUrlForSEO = async () => {

    const blogCategories = await getBlogCategories()
    console.log('blogCategories', blogCategories.map((el) => ({
        source: `/blog/categories/${el.id}`,
        destination: `/blog/categories/${el.slug}`,
        permanent: true
    })))
    const blogTags = await getBlogTags()
    console.log('blogTags', blogTags.map((el) => ({
        source: `/blog/tags/${el.id}`,
        destination: `/blog/tags/${el.slug}`,
        permanent: true
    })))
    const blogPosts = await getBlogPosts()
    console.log('blogPosts', blogPosts.map((el) => ({
        source: `/blog/${el.id}`,
        destination: `/blog/${el.slug}`,
        permanent: true
    })))
    const productCategories = await getProductCategories()
    console.log('productCategories', productCategories.map((el) => ({
        source: `/product-category/${el.databaseId}`,
        destination: `/product-category/${el.slug}`,
        permanent: true
    })))
    const productTags = await getProductTags()
    console.log('productTags', productTags.map((el) => ({
        source: `/product-tag/${el.databaseId}`,
        destination: `/product-tag/${el.slug}`,
        permanent: true
    })))

    const products = await getProduct()
    console.log('products', products.map((el) => ({
        source: `/product/${el.id}`,
        destination: `/product/${el.slug}`,
        permanent: true
    })))


    return (
        <div>

        </div>
    );
};

