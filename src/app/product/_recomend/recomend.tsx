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
    related: number[]
    unsell: number[]
}

async function getProduct(id) {

    const url = `${HOST}/products?include=${id}&per_page=4&status=publish`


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

export const Recomend = async ({id, related, unsell}: RecomendPropsType) => {

    const sameProducts = await getProduct(related)
    const recProducts = await getProduct(unsell)

    return (
        <div>
            <div className={styles.title}><Htag tag={'h2'}>Похожие товары</Htag></div>
            <div className={styles.products}>
                {recProducts.map((el, index) => {

                    return <ProductCard key={el.id}
                                        id={el.id}
                                        image={el.images[0]&&el.images[0]!.src}
                                        title={el.name}
                                        slug={el.slug}
                                        desc={el.short_description}
                    />

                })}
            </div>
            <div className={styles.mobile}>
                <CarouselComponent data={recProducts} comp={'productCard'}/>
            </div>
            <div className={styles.title}><Htag tag={'h2'}>Рекомендуем посмотреть</Htag></div>
            <div className={styles.products}>
                {sameProducts.map((el, index) => {

                    return <ProductCard key={el.id}
                                        id={el.id}
                                        image={el.images[0]&&el.images[0]!.src}
                                        title={el.name}
                                        slug={el.slug}
                                        desc={el.short_description}
                    />

                })}
            </div>
            <div className={styles.mobile}>
                <CarouselComponent data={sameProducts} comp={'productCard'}/>
            </div>
        </div>

    );
};

