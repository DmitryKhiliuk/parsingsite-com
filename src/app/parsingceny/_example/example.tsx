import React from 'react';
import styles from './example.module.sass'
import {HOST, URL} from "@/const/routes";
import {oauth} from "@/utils/oauth";

import {CarouselComponent} from "@/components/carouselComponent";
import {Htag} from "@/components/Htag";
import {ProductCard} from "@/components/productCard";

interface ExamplePropsType {
    id: number | number[]
}

/*async function getProduct(id) {


    const url = `${HOST}/products?include=${id}`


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
          products( where: {include: [${id}], status: "publish",}) {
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
    console.log(res.data)
    return res.data?.products.nodes;
}

export const Example = async ({id}:ExamplePropsType) => {

    const product = await getProduct(id)
    return (
        <>
            { product.length ?
                <div>
                    <div className={styles.main}>
                        {product.map((el, index) => {
                            console.log(el)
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
                        <CarouselComponent data={product} comp={'productCard'}/>
                    </div>
                </div> : <Htag tag={'h6'}>Empty</Htag>


            }
        </>

    );
};

