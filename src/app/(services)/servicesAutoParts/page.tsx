import React from 'react';
import styles from './servicesAutoParts.module.sass'
import {SectionBook} from "@/app/(services)/servicesAutoParts/_sectionBook";
import {SectionCards} from "@/app/(services)/servicesAutoParts/_sectionCards";
import {OLD_URL, PARTS, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import type {Metadata} from "next";
import {SectionBubble} from "@/app/(services)/servicesAutoParts/_sectionBubble";
import MainSection from "@/app/_mainSection/mainSection";
import {SectionInterBlocks} from "@/app/(services)/servicesAutoParts/_sectionInterBlocks";
import {SectionTable} from "@/app/(services)/servicesAutoParts/_sectionTable";
import {TenSection} from "@/app/(services)/servicesAI/_tenSection";

// Функция для получения данных страницы автозапчастей
async function getDataPage() {

    // Формируем URL для запроса
    const url = `${WP}/autoparts?acf_format=standard`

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
    const seo = dataPage[0].acf.seo;
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${PARTS}`,
        },
    };
}

// Основной компонент страницы автозапчастей
const ServicesAutoParts = async () => {
    // Получаем данные страницы
    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        // Основной контейнер страницы
        <div className={styles.main}>
            {/* Главный блок с заголовком и описанием */}
            <MainSection data={data.block_1} place={'parts'}/>
            {/* Секция с пузырьками (категории, преимущества) */}
            <SectionBubble data={data.bubbles}/>
            <SectionBook data={data}/>
            {/*<SectionInterBlocks data={data.image_blocks}/>*/}
            <SectionCards data={data.cards}/>
            <SectionTable data={data.table}/>
            <TenSection dataSource={data.section_11} place={'parts'}/>
        </div>
    );
};

export default ServicesAutoParts;