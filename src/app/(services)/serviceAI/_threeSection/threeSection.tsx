'use client';
import React from 'react';
import styles from './threeSection.module.sass';
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import cn from "classnames";
import useSWR from 'swr';
import {ProductCard} from "@/components/productCard";
import {Htag} from "@/components/Htag";
import {Spinner} from "@/components/spinner";
import {ButtonComponent} from "@/components/button";
import {Dropdown} from "primereact/dropdown";
import {ServiceMenu} from "@/components/serviceMenu";

const navData = [
    {name: 'Маркетинг', code: 315},
    {name: 'Продажи', code: 60},
    {name: 'Ритейл', code: 305},
    {name: 'Автозапчасти', code: 79},
    {name: 'Финтех', code: 207},
    {name: 'Юриспруденция', code: 304},
    {name: 'Инновации', code: 80},
]

type PropsType = {
    dataSource: any
}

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

export const ThreeSection = ({dataSource}: PropsType) => {

    const [active, setActive] = React.useState<number>(315);
    const {data, error, isLoading} = useSWR(['products', active], ([, id]) => fetcher(id), {revalidateOnFocus: false});
    const activeIndex = Object.values(dataSource.case_nav).findIndex((item: any) => item.code === active) + 1;
    console.log(dataSource)
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h3'}>{dataSource.title}</Htag></div>
                <div className={styles.navWrapper}>
                    <ServiceMenu navData={Object.values(dataSource.case_nav)} active={active} setActive={setActive}/>
                    <nav
                        className={styles.nav}
                        data-active-index={activeIndex}
                    >
                        {Object.values(dataSource.case_nav).map((item: any, index) =>
                            <div
                                onClick={() => setActive(item.code)}
                                className={cn(styles.item, active === item.code && styles.active)}
                                key={item.name}
                            >
                                {item.name}
                            </div>
                        )}
                    </nav>
                    <div className={styles.dropdown}>
                        <Dropdown
                        id="task"
                        value={navData.find(item => item.code === active)}
                        options={navData}
                        optionLabel="name"
                        onChange={e => setActive(e.value.code)}
                        className={styles.input}
                    />
                    </div>
                    <div className={styles.cards}>
                        {!isLoading ? data && data.map((el, index) => {
                            return <div key={el.id} className={styles.card}>
                                <ProductCard
                                    id={el.id}
                                    image={el.images[0].src ? el.images[0].src : '/product-default.png'}
                                    title={el.name}
                                    slug={el.slug}
                                    desc={el.short_description}
                                    type={'cases'}
                                />
                            </div>


                        }) : <div style={{
                            display: "flex",
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: 400,
                            width: '100%',
                        }}><Spinner/></div>
                        }
                    </div>
                </div>
                <div className={styles.button}>
                    <ButtonComponent apperance={'primary'} type={'button'} size={'large'}><Htag tag={'link'}>Смотреть
                        все</Htag></ButtonComponent>
                </div>
            </div>
        </div>
    );
};
