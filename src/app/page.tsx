import {MainSection} from "@/app/_mainSection";
import {OurServices} from "@/app/_ourServices";
import {ServicesDetail} from "@/app/_servicesDetail";
import {AboutMain} from "@/app/_aboutMain";
import {Numbers} from "@/app/_numbers";
import {OrderParser} from "@/app/_orderParser";
import {ClientSpeaking} from "@/app/_clientSpeaking";
import {SectionsFaq} from "@/app/_sectionsFAQ";
import type {Metadata} from "next";
import {WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {log} from "node:util";
import {SearchUrlForSEO} from "@/components/searchUrlForSEO";
import {WarningCookies} from "@/components/warningCookies";

async function getDataPage() {

    const url = `${WP}/main?acf_format=standard`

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
    const seo = dataPage[0].acf.seo; // Assuming seo is within acf
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    };
}

export default async function Home() {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        <main>
            <WarningCookies />
            <MainSection data={data.block_1} place={'main'}/>
            <OurServices data={data.blok_2}/>
            <ServicesDetail data={data.block_3}/>
            <AboutMain data={data.block_4}/>
            <Numbers version={'white'} data={data.stata}/>
            <ClientSpeaking data={data.clients_speaking}/>
            <SectionsFaq data={data.faq}/>
            <OrderParser topID={'#FAQ'} visible={true} type={'главная'} />
            {/*<SearchUrlForSEO/>*/}
        </main>
    );
}
