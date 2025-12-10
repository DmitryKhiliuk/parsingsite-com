'use client'

import React from 'react';
//import styles from "@/app/product-category/[slug]/products.module.sass";
import styles from './productCardsListClient.module.sass'
import {ProductCard} from "@/components/productCard";
import {useProducts} from "@/hooks/useProducts";
import {PaginationComp} from "@/components/paginationComp";
import {Skeleton} from "primereact/skeleton";

const ProductsCardsListClient = ({page}: { page: string }) => {

    const {products, loading, error, total} = useProducts(page)

    const getSkeletons = (count: number) => {
        const items = Array(10).fill(null);

        return items.map((_, index) => <Skeleton key={index} height="387px" width="330px"/>)

    }

    return (
        <>
            <div className={styles.cards}>
                {/* Выводим карточки товаров */}
                {products ? products.map((el: any) => {
                    if (el.images[0].src) {
                        return <ProductCard key={el.databaseId}
                                            id={el.databaseId}
                                            image={el.images[0].src ? el.images[0].src : '/product-default.png'}
                                            title={el.name}
                                            slug={el.slug}
                                            desc={el.short_description}
                                            type={'categories'}
                        />
                    }

                }) : getSkeletons(9)}
            </div>
            {
                total && <div className={styles.button}>
                    <PaginationComp totalPages={total.toString()}/>
                </div>
            }
        </>

    );
};

export default ProductsCardsListClient;