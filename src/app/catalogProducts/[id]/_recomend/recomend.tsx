import React from 'react';
import styles from './recomend.module.sass'
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import {ProductCard} from "@/app/catalogProducts/_products/productCard";
import {Htag} from "@/components/Htag";

interface RecomendPropsType {
    id: string
}

async function getProduct(id) {

    const url = `${HOST}/products/${id}`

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

async function getProductCategory(id) {

    const url = `${HOST}/products?per_page=12&category=${id}`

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

export const Recomend = async ({id}:RecomendPropsType) => {

    const product = await getProduct(id)

    const categories: {name: string, id: string}[] = []
    await product.categories.forEach((el) => categories.push({name: el.name, id: el.id}))

    const tags: {name: string, id: string}[] = []
    product.tags.forEach((el) => tags.push({name: el.name, id: el.id}))

    let res:any = []

    categories.sort().reverse()

    for (let i = 0; i < categories.length; i++) {
        const productsRec = await getProductCategory(categories[i].id)
        res.push(productsRec)
    }



    return (
        <div>
            <Htag tag={'h2'}>Похожие товары</Htag>
            <div className={styles.products}>
                {res.flat().filter((el) => el.status === 'publish').map((el, index) => {
                    if (index < 4) {
                        return <ProductCard key={el.id}
                                            id={el.id}
                                            image={el.images[0]!.src}
                                            title={el.name}
                                            desc={el.short_description}
                        />
                    }
                })}
            </div>
            <Htag tag={'h2'}>Рекомендуем посмотреть</Htag>
            <div className={styles.products}>
                {res.flat().filter((el) => el.status === 'publish').map((el, index) => {
                    if (index >= 4 && index < 8 ) {
                        return <ProductCard key={el.id}
                                            id={el.id}
                                            image={el.images[0]!.src}
                                            title={el.name}
                                            desc={el.short_description}
                        />
                    }
                })}
            </div>
        </div>

    );
};

