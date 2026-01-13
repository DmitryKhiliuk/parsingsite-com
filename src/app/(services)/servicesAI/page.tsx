import React from 'react';
import {OneSection} from "@/app/(services)/servicesAI/_oneSection";
import {TwoSection} from "@/app/(services)/servicesAI/_twoSection/twoSection";
import {AI, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import type {Metadata} from "next";
import {ThreeSection} from "@/app/(services)/servicesAI/_threeSection/threeSection";
import {FourSection} from "@/app/(services)/servicesAI/_fourSection";
import {FiveSection} from "@/app/(services)/servicesAI/_fiveSection";
import {SevenSection} from "@/app/(services)/servicesAI/_sevenSection";
import {SixSection} from "@/app/(services)/servicesAI/_sixSection";
import {EightSection} from "@/app/(services)/servicesAI/_eightSection";
import {NineSection} from "@/app/(services)/servicesAI/_nineSection";
import {TenSection} from "@/app/(services)/servicesAI/_tenSection";

async function getDataPage() {

    const url = `${WP}/ai-service?acf_format=standard`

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

const ServiceAI = async () => {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        <div>
            <OneSection data={data.section_1}/>
            <TwoSection data={data.section_2}/>
            <ThreeSection dataSource={data.section_3}/>
            <FourSection dataSource={data.section_4}/>
            <FiveSection dataSource={data.section_5}/>
            <SixSection dataSource={data.section_6}/>
            <SevenSection dataSource={data.section_7}/>
            <EightSection dataSource={data.section_8}/>
            <NineSection dataSource={data.section_9}/>
            <TenSection dataSource={data.section_10} place={'AI'}/>
        </div>
    );
};

export default ServiceAI;