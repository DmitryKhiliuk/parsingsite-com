import React from 'react';
import styles from "@/app/catalogProducts/_products/products.module.sass";
import {ProductCard} from "./productCard";


interface ProductsPropsType {
    products: any
}

export const Products = ({products}:ProductsPropsType) => {
    return (
        <div className={styles.products}>
            {products.map((el) => {
                if (el.images[0] && el.status === 'publish') {
                    return <ProductCard key={el.id}
                                        id={el.id}
                                        image={el.images[0]!.src}
                                        title={el.name}
                                        desc={el.short_description}

                    />
                }

            })}
        </div>
    );
};

