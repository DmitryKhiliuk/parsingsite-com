'use client'
import React, {useEffect, useState} from 'react';
import styles from "@/app/catalogProducts/_products/products.module.sass";
import {ProductCard} from "./productCard";
import {DropDownComponent} from "@/components/dropDown";
import {log} from "node:util";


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

    const [sort, setSort] = useState('top')

    const onChange = (value: {name: string, code: string }) => {
        setSort(value.code)
        console.log(sort)
        /*if (sort === 'new') {
           return  data.sort((a,b) => a.date_created > b.date_created)
        }
        if (sort === 'old') {
            return  data.sort((a,b) => a.date_created < b.date_created)
        }
        return data*/

    }



    return (
        <div className={styles.main}>
            <div className={styles.dropdown}>
                <p>Сортировать</p>
                <DropDownComponent callBack={onChange}/>
            </div>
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

