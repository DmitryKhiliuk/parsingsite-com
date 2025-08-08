import type {Metadata} from "next";
import {WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {Htag} from "@/components/Htag";
import {Suspense, lazy} from "react";

// Lazy imports для компонентов
const MainSection = lazy(() => import("@/app/_mainSection/mainSection"));
const OurServices = lazy(() => import("@/app/_ourServices/ourServices"));
const ServicesDetail = lazy(() => import("@/app/_servicesDetail/servicesDetail"));
const AboutMain = lazy(() => import("@/app/_aboutMain/aboutMain"));
const Numbers = lazy(() => import("@/app/_numbers/numbers"));
const ClientSpeaking = lazy(() => import("@/app/_clientSpeaking/clientSpeaking"));
const SectionsFaq = lazy(() => import("@/app/_sectionsFAQ/sectionsFAQ"));
const OrderParser = lazy(() => import("@/app/_orderParser/orderParser"));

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
            {/*<Htag tag={'h1title'}>Cfvsq ukfysq pfujkjdjr</Htag>*/}
            <Suspense fallback={<div/>}><MainSection data={data.block_1} place={'main'}/></Suspense>
            <Suspense fallback={<div/>}><OurServices data={data.blok_2}/></Suspense>
            <Suspense fallback={<div/>}><ServicesDetail data={data.block_3}/></Suspense>
            <Suspense fallback={<div/>}><AboutMain data={data.block_4}/></Suspense>
            <Suspense fallback={<div/>}><Numbers version={'white'} data={data.stata}/></Suspense>
            <Suspense fallback={<div/>}><ClientSpeaking data={data.clients_speaking}/></Suspense>
            <Suspense fallback={<div/>}><SectionsFaq data={data.faq}/></Suspense>
            <Suspense fallback={<div/>}><OrderParser topID={'#FAQ'} visible={true} type={'главная'} /></Suspense>
            {/*<SearchUrlForSEO/>*/}
        </main>
    );
}
