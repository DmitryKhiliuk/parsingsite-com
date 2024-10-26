import React from 'react';
import styles from './recomend.module.sass'
import {HOST, URL} from "@/const/routes";
import {oauth} from "@/utils/oauth";

import {Htag} from "@/components/Htag";

import {CarouselComponent} from "@/components/carouselComponent";
import {ProductCard} from "@/components/productCard";
import {Logo} from "@/app/_header/logo";

interface RecomendPropsType {
    id: string
    related: number[]
    unsell: number[]
}

/*async function getProduct(id) {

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
}*/

async function getProduct(id) {

    const url = `${URL}/graphql`

    const query = `query ProductsForCategories {
          products( where: {include: [${id}], status: "publish", categoryNotIn: "avtokatalog",orderby: {field: MENU_ORDER, order: ASC}}, first: 4,) {
            nodes {
              name
              databaseId
              shortDescription(format: RENDERED)
              slug
              menuOrder
              image {
                 sourceUrl
              }
            }
            pageInfo {
                hasNextPage
                endCursor
            }
          }
        }`
    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
            query
        }),
    })

    const res = await response.json();

    return res.data?.products.nodes;
}

export const Recomend = async ({id, related, unsell}: RecomendPropsType) => {

    const sameProducts = await getProduct(related)
    const recProducts = await getProduct(unsell)
    console.log('cat',recProducts)
    return (
        <div>
            <div className={styles.title}><Htag tag={'h2'}>Похожие товары</Htag></div>
            <div className={styles.products}>
                {recProducts.map((el, index) => {

                    return <ProductCard key={el.databaseId}
                                                    id={el.databaseId}
                                                    image={el.image.sourceUrl ? el.image.sourceUrl : '/product-default.png'}
                                                    title={el.name}
                                                    slug={el.slug}
                                                    desc={el.shortDescription}
                                                    type={'categories'}
                    />

                })}
            </div>
            <div className={styles.mobile}>
                <CarouselComponent data={recProducts} comp={'productCard'}/>
            </div>
            <div className={styles.title}><Htag tag={'h2'}>Рекомендуем посмотреть</Htag></div>
            <div className={styles.products}>
                {sameProducts.map((el, index) => {

                    return <ProductCard key={el.databaseId}
                                                    id={el.databaseId}
                                                    image={el.image.sourceUrl ? el.image.sourceUrl : '/product-default.png'}
                                                    title={el.name}
                                                    slug={el.slug}
                                                    desc={el.shortDescription}
                                                    type={'categories'}
                    />

                })}
            </div>
            <div className={styles.mobile}>
                <CarouselComponent data={sameProducts} comp={'productCard'}/>
            </div>
        </div>

    );
};

