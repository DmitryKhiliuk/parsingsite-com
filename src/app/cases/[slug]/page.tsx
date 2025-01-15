import React from 'react';
import {CASES, MAIN, WP} from "@/const/routes";
import styles from './casesItem.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {CrumbsType} from "@/types/types";
import {oauth} from "@/utils/oauth";
import { Htag } from '@/components/Htag';

async function getDataItemPage(id) {

    const url = `${WP}/cases?_fields=acf.cases.${id}`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

const Page = async ({params}:{params: {slug: string}}) => {

     const res = await getDataItemPage(params.slug)
    const data: any = Object.values(res[0].acf.cases)[0]

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Кейсы', url: CASES},
        {label: data.short_title, url: ''},
    ]

    const htmlContent = <div dangerouslySetInnerHTML={{ __html: data.content }} style={{ whiteSpace: "pre-line"}}/>
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <div><BreadCrumbs data={crumbs}/></div>
                </div>
                <div className={styles.title}><Htag tag={'h1'}>{data.title}</Htag></div>
                <div className={styles.content}>{htmlContent}</div>
                <div className={styles.frame}></div>
            </div>
        </div>
    );
};

export default Page;