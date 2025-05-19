import React, {Suspense} from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {mobileServiceTopSection} from "@/data/mobileService";
import {TopImageMobile} from "@/app/(services)/servicesMobile/_topImageMobile";
import {SectionTwoMobile} from "@/app/(services)/servicesMobile/_sectionTwoMobile";
import {SectionThreeMobile} from "@/app/(services)/servicesMobile/_sectionThreeMobile";
import {SectionFourMobile} from "@/app/(services)/servicesMobile/_sectionFourMobile";
import {ExamplesWorksOfMobile} from "@/app/(services)/servicesMobile/_examplesWorksOfMobile";
import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";
import {AI, MOBILE, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {OrderParser} from "@/app/_orderParser";
import {log} from "node:util";

async function getDataPage() {

    const url = `${WP}/mobile?acf_format=standard`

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
            canonical: `${OLD_URL}${MOBILE}`,
        },
    };
}

const ServicesMobile = async () => {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf
    console.log(data)
    return (
        <div>
            <TopSection data={data.main_block} image={<TopImageMobile data={data.main_block}/>}/>
            <SectionTwoMobile data={data.block_2} />
            <SectionThreeMobile data={data.block_3}/>
            <SectionFourMobile data={data.block_4}/>
            <div id={'mobileExample'}>
               <Suspense fallback={<Loader/>}>
                   <ExamplesWorksOfMobile data={Object.values(data.examples)}/>
               </Suspense>
            </div>
        </div>
    );
};

export default ServicesMobile;