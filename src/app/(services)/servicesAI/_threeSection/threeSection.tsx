'use client';
import React from 'react';
import styles from './threeSection.module.sass';
import {CUSTOM, HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import useSWR from 'swr';
import {ProductCard} from "@/components/productCard";
import {Htag} from "@/components/Htag";
import {Spinner} from "@/components/spinner";
import {ButtonComponent} from "@/components/button";
import {ServiceMenu} from "@/components/serviceMenu";
import Link from "next/link";


type PropsType = {
    dataSource: any
}

const fetcher = async (slug: string, page: string = '1') => {
    //const url = `${HOST}/products?status=publish&orderby=menu_order&order=asc&per_page=4&page=${page}&category=${id}`;
    const url = `${CUSTOM}/cases-by-category?category_slug=${slug}`
    const requestData = {url, method: 'GET'};
    const headers = oauth.toHeader(oauth.authorize(requestData));
    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"
        },
        method: "GET"
    });
    return response.json();
};

// Компонент ThreeSection отвечает за вывод секции с карточками товаров и навигацией по категориям
export const ThreeSection = ({dataSource}: PropsType) => {
    // active — id активной категории
    const [active, setActive] = React.useState<string>('artificial_intelligence');
    // Получаем данные товаров по активной категории
    const {data, error, isLoading} = useSWR(['products', active], ([, id]) => fetcher(id), {revalidateOnFocus: false});
    console.log(data)
    // Индекс активной категории для навигации
    const activeIndex = Object.values(dataSource.case_nav).findIndex((item: any) => item.code === active) + 1;
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h3'}>{dataSource.title}</Htag></div>
                <div className={styles.navWrapper}>
                    {/* Навигация по категориям */}
                    <ServiceMenu navData={Object.values(dataSource.case_nav)} active={active} setActive={setActive}/>
                    <div className={styles.cards}>
                        {/* Выводим карточки товаров, если нет загрузки */}
                        {!isLoading ? data && data.map((el, index) => {
                            return <div key={el.case.id} className={styles.card}>
                                <ProductCard
                                    id={el.case.id}
                                    image={el.case.image || '/product-default.png'}
                                    title={el.case.title}
                                    slug={el.case.slug}
                                    desc={el.case.description}
                                    type={'cases'}
                                />
                            </div>
                        }) : <div style={{
                            display: "flex",
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: 420,
                            width: '100%',
                        }}><Spinner/></div>
                        }
                    </div>
                </div>
                <div className={styles.button}>
                    <Link href={`/cases/categories/all`}><ButtonComponent apperance={'primary'} type={'button'} size={'large'}><Htag tag={'link'}>Смотреть все</Htag></ButtonComponent></Link>
                </div>
            </div>
        </div>
    );
};
