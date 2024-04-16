'use client'
import React, {useEffect, useState} from 'react';
import {CATALOG, HOST, MAIN} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from './products.module.sass'
import {ProductCard} from "@/app/catalog/_productCard";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import {usePathname} from "next/navigation";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import CatalogProducts from "@/app/catalogProducts/page";
import {CatalogTitle} from "@/app/catalog/_catalogTitle";

interface CategoriesContentPropsType {
    id: string
}

const CategoriesPage = ({params}: {params : {category: string}}) => {

    const [data, setData] = useState<any>([]);
    const [pages, setPages] = useState<number>(9);
    const [loading, setLoading] = useState<boolean>(false);
    const [totalPages, setTotalPages] = useState<number>();
    const [title, setTitle] = useState<string>('');


    useEffect(() => {

        const fetchingTitle = async () => {
            const url = `${HOST}/products/categories/${params.category}`


            const requestData = {
                url,
                method: 'GET',
            };

            const headers = oauth.toHeader(oauth.authorize(requestData));

            try {
                const response = await fetch(url, {
                    headers: {
                        Authorization: headers['Authorization'],
                        "Content-Type": "application/x-www-form-urlencoded"

                    },
                    method: "GET"
                })
                const json = await response.json()
                console.log(json)
                if (json.code) {
                    setTitle('Каталог')
                } else {
                    setTitle(json.name)
                }

            }
            catch (error) {

            }
        }
        const dataFetching = async () => {
            setLoading(true)
            const urlCat = `${HOST}/products?category=${params.category}&per_page=${pages}&status=publish`
            const emptyUrl = `${HOST}/products?per_page=${pages}&status=publish`
            const url = params.category === 'all' ? emptyUrl : urlCat

            const requestData = {
                url,
                method: 'GET',
            };

            const headers = oauth.toHeader(oauth.authorize(requestData));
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
        fetchingTitle()
        dataFetching()

    }, [pages]);

    //const titleCrumbs = pathname === 'all' ? 'Все категории' : catForTitle.name

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: title, url: ''},
    ]

    return (
        <div className={styles.main}>
            <CatalogTitle title={title} loading={loading}/>
           {/*<div className={styles.topPanel}>
               {!loading&&<nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>}
               {!loading&&<div className={styles.title}><Htag tag={'h1'}>{title}</Htag></div>}
            </div>*/}
            {data.length &&<div className={styles.cards}>
                {data.length && data.map((el) => {
                    if (el.images[0]) {
                        return <ProductCard key={el.id}
                                            id={el.id}
                                            image={el.images[0]!.src}
                                            title={el.name}
                                            desc={el.short_description}
                        />
                    }

                })}
            </div>}
            {totalPages && data.length < totalPages && <div onClick={() => setPages(pages + 9)}>
                <ButtonComponent apperance={'secondary'} type={'button'} size={'large'}>{loading ?
                    <Htag tag={'link'}>Загрузка...</Htag> : <Htag tag={'link'}>Показать
                        больше</Htag>}</ButtonComponent>
            </div>}
        </div>
    );
};

export default CategoriesPage;

