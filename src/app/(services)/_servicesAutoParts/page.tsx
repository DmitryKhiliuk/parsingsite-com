import React from 'react';
import {SectionMain} from "@/app/(services)/_servicesAutoParts/_sectionMain";
import styles from './servicesAutoParts.module.sass'
import {SectionBook} from "@/app/(services)/_servicesAutoParts/_sectionBook";
import {SectionCards} from "@/app/(services)/_servicesAutoParts/_sectionCards";
import {SectionTable} from "@/app/(services)/_servicesAutoParts/_sectionTable";
import {OrderParser} from "@/app/_orderParser";
import {SectionInterBlocks} from "@/app/(services)/_servicesAutoParts/_sectionInterBlocks";
import {WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import type {Metadata} from "next";
import {SectionBubble} from "@/app/(services)/_servicesAutoParts/_sectionBubble";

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

export const metadata: Metadata = {
    title: "Проценка автозапчастей",
    description: "Закажите услугу по проценке автозапчастей прямо сейчас и получите бесплатную консультацию и индивидуальную Full-time команду!\n",
};

const ServicesAutoParts = async () => {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    console.log('data', data)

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