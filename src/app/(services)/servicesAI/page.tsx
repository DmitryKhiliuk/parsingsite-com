import React from 'react';
import styles from './servicesParsing.module.sass'

import type {Metadata} from "next";
import {AI, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageParsing} from "@/app/(services)/servicesAI/_topImageParsing";
import {SecondSection} from "@/app/(services)/servicesAI/_secondSection";
import {Advantages} from "@/app/(services)/servicesAI/_advantages";
import {Applying} from "@/app/(services)/servicesAI/_applying";
import {HowItWorks} from "@/app/(services)/servicesAI/_howItWorks";
import {OrderParser} from "@/app/_orderParser";



async function getDataPage() {

    const url = `${WP}/ai?acf_format=standard`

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
        alternates: {
            canonical: `${OLD_URL}${AI}`,
        },
    };
}

const servicesParsing = async () => {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        <div className={styles.main}>
            <TopSection data={data.main_block} image={<TopImageParsing data={data.main_block}/>}/>
            <SecondSection data={data.block_2}/>
            <Advantages data={data.block_3}/>
            <Applying data={data.block_4}/>
            <HowItWorks data={data.block_6}/>
        </div>
    );
};

export default servicesParsing;