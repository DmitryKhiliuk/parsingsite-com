import React from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageWeb} from "@/app/(services)/servicesWeb/_topImageWeb";
import {SectionTwoWeb} from "@/app/(services)/servicesWeb/_sectionTwoWeb";
import {SectionThreeWeb} from "@/app/(services)/servicesWeb/_sectionThreeWeb";
import type {Metadata} from "next";
import {OLD_URL, WEB, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";

// Функция для получения данных страницы веб-сервисов
async function getDataPage() {

    // Формируем URL для запроса
    const url = `${WP}/web?acf_format=standard`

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

// Основной компонент страницы веб-сервисов
const ServicesWeb = async () => {
    // Получаем данные страницы
    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        // Основной контейнер страницы
        <div>
            {/* Главная секция с заголовком и изображением */}
            <TopSection data={data.main_block} image={<TopImageWeb data={data.main_block}/>}/>
            {/* Вторая секция с преимуществами */}
            <SectionTwoWeb data={data.block_2}/>
            {/* Третья секция с дополнительной информацией */}
            <SectionThreeWeb data={data.block_3}/>
        </div>
    );
};

export default ServicesWeb;