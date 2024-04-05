import React from 'react';
import {oauth} from "@/utils/oauth";
import styles from './products.module.sass'
import {ProductCard} from "@/app/catalog/_productCard";
import {permanentRedirect} from "next/navigation";

async function getProducts(paramsCategories) {

    const urlCat = `http://parsingsite.ru/wp-json/wc/v3/products?per_page=100&${paramsCategories}`
    const emptyUrl = `http://parsingsite.ru/wp-json/wc/v3/products?per_page=100`
    const url = paramsCategories === '' ? emptyUrl : urlCat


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

const CatalogProducts = async ({
                                   searchParams
                               }:{
    searchParams?: any
}) => {

    const paramsCategories = searchParams.sideCategories

    const products = await getProducts(paramsCategories)

    return (
        <div className={styles.main}>
            {products.map((el) => {
                if (el.images[0] && el.status === 'publish') {
                    return <ProductCard key={el.id}
                                        image={el.images[0]!.src}
                                        title={el.name}
                                        desc={el.short_description}
                    />
                }

            })}
        </div>
    );
};

export default CatalogProducts;