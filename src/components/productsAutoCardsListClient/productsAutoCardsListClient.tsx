'use client'

import React from 'react';
import styles from './productAutoCardsListClient.module.sass'
import {Skeleton} from "primereact/skeleton";
import Image from "next/image";
import Link from "next/link";
import {useAutoProducts} from "../../hooks/useAutoProducts";


const ProductsAutoCardsListClient = ({slug}: { slug: string }) => {

    const {products, isLoading, error} = useAutoProducts(slug)

    const getSkeletons = (count: number) => {
        const items = Array(42).fill(null);

        return items.map((_, index) => <Skeleton key={index} height="152.4px" width="120px"/>)

    }
    console.log('products', products)
    return (
        <>
            <div className={styles.autocards}>
                {/* Выводим карточки товаров */}
                {products.length ? products.map((el: any) => {

                        return <Link href={`/product/${el.slug}`} key={el.databaseId} className={styles.link}>
                            <div className={styles.autoCard}>
                                <Image
                                    src={el.image?.sourceUrl}
                                    fill={true}
                                    alt="about"
                                    className={styles.img}
                                    quality={100}
                                />

                            </div>
                            <div className={styles.title}>{el.name}</div>
                        </Link>


                }) : getSkeletons(9)}
            </div>
        </>

    );
};

export default ProductsAutoCardsListClient;