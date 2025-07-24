'use client';
import React from 'react';
import styles from './threeSection.module.sass';
import Link from "next/link";
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import cn from "classnames";
import {Example} from "@/app/parsingceny/_example";
import useSWR from 'swr';
import {ProductCard} from "@/components/productCard";
import {Htag} from "@/components/Htag";
import {Spinner} from "@/components/spinner";

const navData = [
    {title: 'Продажи', id: 315},
    {title: 'HR', id: 60},
    {title: 'Маркетинг', id: 305},
    {title: 'Финтех', id: 79},
    {title: 'Образование', id: 207},
    {title: 'Автозапчасти', id: 304},
    {title: 'Ритейл', id: 80},
]

const fetcher = async (id: number, page: string = '1') => {
    const url = `${HOST}/products?status=publish&orderby=menu_order&order=asc&per_page=4&page=${page}&category=${id}`;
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

export const ThreeSection = () => {

    const [active, setActive] = React.useState<number>(315);
    const {data, error, isLoading} = useSWR(['products', active], ([, id]) => fetcher(id), {revalidateOnFocus: false});
    const activeIndex = navData.findIndex(item => item.id === active) + 1;

    const product = data ? JSON.stringify(data, null, 2) : [];

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h3'}>{'Успешные кейсы'}</Htag></div>
                <div className={styles.navWrapper}>
                    <nav
                        className={styles.nav}
                        style={{'--my-var': navData.length + 'px'} as React.CSSProperties}
                        data-active-index={activeIndex}
                    >
                        {navData.map((item, index) =>
                            <div
                                onClick={() => setActive(item.id)}
                                className={cn(styles.item, active === item.id && styles.active)}
                                key={item.title}
                            >
                                {item.title}
                            </div>
                        )}
                    </nav>
                </div>
                <div className={styles.cards}>
                    {!isLoading ? data && data.map((el, index) => {
                        return <ProductCard key={el.id}
                                            id={el.id}
                                            image={el.images[0].src ? el.images[0].src : '/product-default.png'}
                                            title={el.name}
                                            slug={el.slug}
                                            desc={el.short_description}
                                            type={'cases'}
                        />


                    }) : <div style={{
                        display: "flex",
                        justifyContent: 'center',
                        alignItems: 'center',
                        height: '100%',
                        width: '100%',
                    }}><Spinner/></div>
                    }
                </div>
                {/* пример использования данных */}
                {error && <div>Ошибка загрузки</div>}
            </div>
        </div>
    );
};
