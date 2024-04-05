'use client'
import React, {useEffect, useState} from 'react';
import styles from "@/app/catalogProducts/_products/products.module.sass";
import {ProductCard} from "./productCard";


interface ProductsPropsType {
    products: any
}

export const Products = ({products}:ProductsPropsType) => {

    useEffect(() => {
        setMore(9)
    }, [products]);

    const data = products.filter((el) => el.status === 'publish')

    const [more, setMore] = useState(9)
    const onClickHandler = () => {
        if (data.length > more) {
            setMore(more + 9)
        }

    }

    return (
        <div className={styles.main}>
            <div className={styles.products}>
                {data.map((el, index) => {
                    if (el.images[0] && index < more) {
                        return <ProductCard key={el.id}
                                            id={el.id}
                                            image={el.images[0]!.src}
                                            title={el.name}
                                            desc={el.short_description}
                        />
                    }

                })}
            </div>
            {data.length > more && <button onClick={onClickHandler}>Загрузить больше</button>}
        </div>

    );
};

