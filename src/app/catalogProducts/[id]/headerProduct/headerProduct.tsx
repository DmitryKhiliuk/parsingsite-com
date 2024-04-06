import React from 'react';
import {CATALOG, HOST, MAIN} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import styles from './headerProduct.module.sass'
import Image from "next/image";
import Link from "next/link";

interface HeaderProductPropsType {
    id: string
}

async function getProduct(id) {

    const url = `${HOST}/products/${id}`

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


export const HeaderProduct = async ({id}: HeaderProductPropsType) => {

    const product = await getProduct(id)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: product.name, url: `${CATALOG}/${id}`},
    ]

    return (
        <div className={styles.main}>
            <div className={styles.bread}><BreadCrumbs data={crumbs}/></div>
            <div className={styles.mainSection}>
                <div className={styles.imageBox}>
                    <div className={styles.image}>
                        <Image
                            src={product.images[0]!.src}
                            fill={true}
                            sizes={''}
                            alt="img"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
                <div className={styles.content}></div>
            </div>
            <div className={styles.menu}>
                <Link href={`${id}/desc`}>Описание</Link>
                <Link href={`${id}/reviews`}>Отзывы</Link>
            </div>
        </div>
    );
};

