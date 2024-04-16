'use client'
import React, {useEffect, useState} from 'react';
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from "@/app/catalog/categories/[category]/products.module.sass";
import {ProductCard} from "@/app/catalog/_productCard";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";

interface CategoriesContentPropsType {
    id: string
    dataProps: any
}

export const CategoriesContent = ({id, dataProps}:CategoriesContentPropsType) => {

    const [data, setData] = useState<any>([]);
    const [pages, setPages] = useState<number>(9);
    const [loading, setLoading] = useState<boolean>(false);
    const [totalPages, setTotalPages] = useState<number>();

    useEffect(() => {

        const urlCat = `${HOST}/products?category=${id}&per_page=${pages}&status=publish`
        const emptyUrl = `${HOST}/products?per_page=${pages}&status=publish`
        const url = id === 'all' ? emptyUrl : urlCat

        const requestData = {
            url,
            method: 'GET',
        };

        const headers = oauth.toHeader(oauth.authorize(requestData));
        const dataFetching = async () => {
            setLoading(true)
            try {
                const res = await fetch(url, {
                    headers: {
                        Authorization: headers['Authorization'],
                        "Content-Type": "application/x-www-form-urlencoded"

                    },
                    method: "GET"
                })
                const count = res.headers.get('X-Wp-Total')
                const json = await res.json()
                setData([...json])
                count && setTotalPages(+count)
                setLoading(false)
            }
            catch (error) {
                console.log(error)
                setLoading(false)
            }
        }
        dataFetching()

    }, [pages]);

    console.log(pages)
    console.log(totalPages)

    return (


        <div>

            <div className={styles.cards}>
                {data.length&&data.map((el) => {
                    if (el.images[0]) {
                        return <ProductCard key={el.id}
                                            image={el.images[0]!.src}
                                            title={el.name}
                                            desc={el.short_description}
                        />
                    }

                })}
            </div>
            {
            totalPages && data.length < totalPages && <div onClick={() => setPages(pages + 9)}>
                <ButtonComponent apperance={'secondary'} type={'button'} size={'large'}>{loading ?
                    <Htag tag={'link'}>Загрузка...</Htag> : <Htag tag={'link'}>Показать
                        больше</Htag>}</ButtonComponent>
            </div>
            }
        </div>
    );
};

