import React from 'react';
import styles from './example.module.sass'
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {ProductCard} from "@/app/catalogSearch/_productCard";
import {CarouselComponent} from "@/components/carouselComponent";
import {Htag} from "@/components/Htag";

interface ExamplePropsType {
    id: number | number[]
}

async function getProduct(id) {


    const url = `${HOST}/products?include=${id}?status=publish`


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

export const Example = async ({id}:ExamplePropsType) => {

    const product = await getProduct(id)

    return (
        <>
            { product.length ?
                <div>
                    <div className={styles.main}>
                        {product.filter((el) => el.status === 'publish').map((el, index) => {

                            return <ProductCard key={el.id}
                                                id={el.id}
                                                image={el.images[0]!.src}
                                                title={el.name}
                                                slug={el.slug}
                                                desc={el.short_description}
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

