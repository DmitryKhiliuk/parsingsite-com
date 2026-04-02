/*Главная страница*/
import type {Metadata} from "next";
import {WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {lazy, Suspense} from "react";
import MainSection from "@/app/_mainSection/mainSection";

// 1. Указываем интервал обновления (например, 3600 секунд = 1 час)
// Это превращает страницу в ISR (Incremental Static Regeneration)
export const revalidate = 3600;



// Lazy imports для компонентов главной страницы
//const MainSection = lazy(() => import("@/app/_mainSection/mainSection"));
const OurServices = lazy(() => import("@/app/_ourServices/ourServices"));
const ServicesDetail = lazy(() => import("@/app/_servicesDetail/servicesDetail"));
const AboutMain = lazy(() => import("@/app/_aboutMain/aboutMain"));
const Numbers = lazy(() => import("@/app/_numbers/numbers"));
const ClientSpeaking = lazy(() => import("@/app/_clientSpeaking/clientSpeaking"));
const SectionsFaq = lazy(() => import("@/app/_sectionsFAQ/sectionsFAQ"));
const OrderParser = lazy(() => import("@/app/_orderParser/orderParser"));


// Получение данных для главной страницы с сервера WordPress
/*async function getDataPage() {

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
}*/

async function getDataPage() {
    const url = `${WP}/main?acf_format=standard`;
    const requestData = { url, method: 'GET' };
    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        // Убираем cache: 'no-cache'
        // Вместо этого кэшируем на 1 час (3600 сек) или на 10 минут (600 сек)
        next: { revalidate: 3600 },
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"
        },
        method: "GET"
    });

    if (!response.ok) throw new Error('Failed to fetch data');
    return response.json();
}

// Генерация SEO-метаданных для страницы
export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo; // Предполагается, что seo находится внутри acf
    console.log(seo)
    return {
        metadataBase: new URL('https://parsingsite.ru/'),
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        openGraph: {
            title: seo.title,
            description: seo.description,
            url: '/',
            siteName: 'parsingsite.ru',
            images: seo.openGraphImage,
            locale: 'ru_RU',
            type: 'website',
        },
    };
}

export default async function Home() {

    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        <main>
            <MainSection data={data.block_1} place={'main'}/>
            <Suspense fallback={<div/>}><OurServices data={data.blok_2}/></Suspense>
            <Suspense fallback={<div/>}><ServicesDetail data={data.block_3}/></Suspense>
            <Suspense fallback={<div/>}><AboutMain data={data.block_4}/></Suspense>
            <Suspense fallback={<div/>}><Numbers version={'white'} data={data.stata}/></Suspense>
            <Suspense fallback={<div/>}><ClientSpeaking data={data.section_10}/></Suspense>
            <Suspense fallback={<div/>}><SectionsFaq data={data.faq}/></Suspense>
            <Suspense fallback={<div/>}><OrderParser topID={'#FAQ'} visible={true} type={'главная'} /></Suspense>
        </main>
    );
}
