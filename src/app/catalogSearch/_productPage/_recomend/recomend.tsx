import React from 'react';
import styles from './recomend.module.sass'
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import Link from "next/link";

import {Htag} from "@/components/Htag";
import {ProductCard} from "@/app/catalogSearch/_productCard";
import {CarouselComponent} from "@/components/carouselComponent";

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

export const Recomend = async ({id}: RecomendPropsType) => {

    const product = await getProduct(id)

    const categories: { name: string, id: string }[] = []
    await product.categories.forEach((el) => categories.push({name: el.name, id: el.id}))

    const tags: { name: string, id: string }[] = []
    product.tags.forEach((el) => tags.push({name: el.name, id: el.id}))

    let res: any = []

    categories.sort().reverse()

    for (let i = 0; i < categories.length; i++) {
        const productsRec = await getProductCategory(categories[i].id)
        res.push(productsRec)
    }

    const publishProducts = res.flat().filter((el) => el.status === 'publish')

    const sameProducts = publishProducts.filter((el, index) => index < 4)
    const recProducts = publishProducts.filter((el, index) => index > 4 && index <= 8)

    return (
        <div>
            <div className={styles.title}><Htag tag={'h2'}>Похожие товары</Htag></div>
            <div className={styles.products}>
                {sameProducts.map((el, index) => {

                    return <ProductCard key={el.id}
                                        id={el.id}
                                        image={el.images[0]!.src}
                                        title={el.name}
                                        desc={el.short_description}
                    />

                })}
            </div>
            <div className={styles.mobile}>
                <CarouselComponent data={sameProducts} comp={'productCard'}/>
            </div>
            <div className={styles.title}><Htag tag={'h2'}>Рекомендуем посмотреть</Htag></div>
            <div className={styles.products}>
                {recProducts.map((el, index) => {

                    return <ProductCard key={el.id}
                                        id={el.id}
                                        image={el.images[0]!.src}
                                        title={el.name}
                                        desc={el.short_description}
                    />

                })}
            </div>
            <div className={styles.mobile}>
                <CarouselComponent data={recProducts} comp={'productCard'}/>
            </div>
        </div>

    );
};

