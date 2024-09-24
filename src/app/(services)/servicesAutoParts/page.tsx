import React from 'react';
import {SectionMain} from "@/app/(services)/servicesAutoParts/_sectionMain";
import styles from './servicesAutoParts.module.sass'
import {SectionBook} from "@/app/(services)/servicesAutoParts/_sectionBook";
import {SectionCards} from "@/app/(services)/servicesAutoParts/_sectionCards";
import {SectionTable} from "@/app/(services)/servicesAutoParts/_sectionTable";
import {OrderParser} from "@/app/_orderParser";
import {SectionInterBlocks} from "@/app/(services)/servicesAutoParts/_sectionInterBlocks";
import {WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import type {Metadata} from "next";
import {SectionBubble} from "@/app/(services)/servicesAutoParts/_sectionBubble";

async function getDataPage() {

    const url = `${WP}/autoparts?acf_format=standard`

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

export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo;
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    };
}

const ServicesAutoParts = async () => {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        <div className={styles.main}>
            <SectionMain data={data.main}/>
            <SectionBubble data={data.bubbles}/>
            <SectionBook data={data.book}/>
            <SectionInterBlocks data={data.image_blocks}/>
            <SectionCards data={data.cards}/>
            <SectionTable data={data.table}/>
            <OrderParser visible={false}/>
        </div>
    );
};

export default ServicesAutoParts;