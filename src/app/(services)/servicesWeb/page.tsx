import React from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageWeb} from "@/app/(services)/servicesWeb/_topImageWeb";
import {SectionTwoWeb} from "@/app/(services)/servicesWeb/_sectionTwoWeb";
import {SectionThreeWeb} from "@/app/(services)/servicesWeb/_sectionThreeWeb";
import type {Metadata} from "next";
import {AI, OLD_URL, WEB, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {OrderParser} from "@/app/_orderParser";

async function getDataPage() {

    const url = `${WP}/web?acf_format=standard`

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
            canonical: `${OLD_URL}${WEB}`,
        },
    };
}

const ServicesWeb = async () => {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        <div>
            <TopSection data={data.main_block} image={<TopImageWeb data={data.main_block}/>}/>
            <SectionTwoWeb data={data.block_2}/>
            <SectionThreeWeb data={data.block_3}/>
            {/*<div id={'exampleWeb'}>
                <Suspense fallback={<Loader/>}>
                    <ExamplesWorksOfWeb data={Object.values(data.examples)}/>
                </Suspense>
            </div>*/}
        </div>
    );
};

export default ServicesWeb;