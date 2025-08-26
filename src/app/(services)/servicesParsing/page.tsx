import React, {Suspense} from 'react';
import styles from './servicesParsing.module.sass'
import {TopSection} from "../_topSection";
import {SecondSection} from "@/app/(services)/servicesParsing/_secondSection";
import {Advantages} from "@/app/(services)/servicesParsing/_advantages";
import {Applying} from "@/app/(services)/servicesParsing/_applying";
import {Competitors} from "@/app/(services)/servicesParsing/_competitors";
import {HowItWorks} from "@/app/(services)/servicesParsing/_howItWorks";
import {ExamplesWorks} from "@/app/(services)/servicesParsing/_examplesWorks";
import {WhyUs} from "@/app/(services)/servicesParsing/_whyUs";
import {TopImageParsing} from "@/app/(services)/servicesParsing/_topImageParsing";
import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";
import {OLD_URL, PARS, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import OrderParser from "@/app/_orderParser/orderParser";


// Функция для получения данных страницы парсинга
async function getDataPage() {

    // Формируем URL для запроса
    const url = `${WP}/parsing_sites?acf_format=standard`

    // Формируем параметры запроса
    const requestData = {
        url,
        method: 'GET',
    };

    // Формируем заголовки авторизации OAuth
    const headers = oauth.toHeader(oauth.authorize(requestData));

    // Выполняем запрос к API WordPress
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

// Генерация метаданных для SEO
export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo; // Предполагается, что seo находится внутри acf
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${PARS}`,
        },
    };
}

// Основной компонент страницы сервиса парсинга
const servicesParsing = async () => {
    // Получаем данные страницы
    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        // Основной контейнер страницы
        <div className={styles.main}>
            {/* Главная секция с заголовком и изображением */}
            <TopSection data={data.main_block} image={<TopImageParsing data={data.main_block}/>}/>
            <SecondSection data={data.block_2}/>
            <Advantages data={data.block_3}/>
            <Applying data={data.block_4}/>
            <Competitors data={data.block_5}/>
            <HowItWorks data={data.block_6}/>
            <Suspense fallback={<Loader/>}>
                <ExamplesWorks data={Object.values(data.examples)} />
            </Suspense>
            <WhyUs/>
            <OrderParser topID={'#examples-works'} visible={true} type={data.main_block.title}/>
        </div>
    );
};

export default servicesParsing;