'use client';
import React from 'react';
import styles from './threeSection.module.sass';
import Link from "next/link";
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import cn from "classnames";

const navData = [
    {title: 'Продажи', id: 315},
    {title: 'HR', id: 60},
    {title: 'Маркетинг', id: 305},
    {title: 'Финтех', id: 79},
    {title: 'Образование', id: 207},
    {title: 'Автозапчасти', id: 304},
    {title: 'Ритейл', id: 80},
]

async function getData(id: string, page: string = '1') {
    const url = `${HOST}/products?status=publish&orderby=menu_order&order=asc&per_page=4&page=${page}&category=${id}`
    console.log(id)
    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

export const ThreeSection = () => {

    const [active, setActive] = React.useState<number>(315);

    const activeIndex = navData.findIndex(item => item.id === active) + 1;

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.navWrapper}>
                    <nav
                        className={styles.nav}
                        style={{ '--my-var': navData.length + 'px' } as React.CSSProperties}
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
            </div>
        </div>
    );
};
