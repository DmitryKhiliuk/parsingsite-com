import React from 'react';
import OAuth from "oauth-1.0a";
import crypto from "crypto";
import {MenuItem} from "primereact/menuitem";
import {CATALOG, MAIN} from "@/const/routes";
import Link from "next/link";
import {ProductCard} from "@/app/catalog/_productCard";
import styles from './products.module.sass'

interface ProductsPropsType {
    params: {
        category: string
    }

}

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



async function getData(category:string) {

    const urlCat = `http://parsingsite.ru/wp-json/wc/v3/products?category=${category}&per_page=100`
    const emptyUrl = `http://parsingsite.ru/wp-json/wc/v3/products?per_page=100`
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
    return response.json()
}


const items: MenuItem[] = [
    {label: 'Каталог', url: CATALOG},

]
const home: MenuItem = {label: 'Главная', url: MAIN}

const Products = async ({ params: { category } }: ProductsPropsType, ) => {

    const cat = await getData(category)

    return (
        <div className={styles.main}>
            {cat.map((el) => {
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

export default Products;