'use client'
import React, {useEffect, useState} from 'react';
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from "@/app/catalog/categories/[category]/products.module.sass";
import {ProductCard} from "@/app/catalog/_productCard";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";

interface CategoriesContentPropsType {
    id: string
}

export const CategoriesContent = ({id}:CategoriesContentPropsType) => {

    const [data, setData] = useState<any>([]);
    const [pages, setPages] = useState<any>([9]);

    useEffect(() => {

        const urlCat = `${HOST}/products?category=${id}&per_page=9&status=publish`
        const emptyUrl = `${HOST}/products?per_page=9&status=publish`
        const url = id === 'all' ? emptyUrl : urlCat

        const requestData = {
            url,
            method: 'GET',
        };

        const headers = oauth.toHeader(oauth.authorize(requestData));
        fetch(url, {
            headers: {
                Authorization: headers['Authorization'],
                "Content-Type": "application/x-www-form-urlencoded"

            },
            method: "GET"
        })
            .then((res) => res.json())
            .then((data) => {
                setData(data)
            })
    }, []);


    return (


        <>
            <div className={styles.cards}>
                {data.map((el) => {
                    if (el.images[0]) {
                        return <ProductCard key={el.id}
                                            image={el.images[0]!.src}
                                            title={el.name}
                                            desc={el.short_description}
                        />
                    }

                })}
            </div>
           <div onClick={() => setPages(18)}>
               <ButtonComponent apperance={'secondary'} type={'button'} size={'large'}><Htag tag={'link'}>Показать
                   больше</Htag></ButtonComponent>
           </div>

        </>
    );
};

