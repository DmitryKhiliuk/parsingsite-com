import React, {Suspense} from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageMobile} from "@/app/(services)/servicesMobile/_topImageMobile";
import {SectionTwoMobile} from "@/app/(services)/servicesMobile/_sectionTwoMobile";
import {SectionThreeMobile} from "@/app/(services)/servicesMobile/_sectionThreeMobile";
import {SectionFourMobile} from "@/app/(services)/servicesMobile/_sectionFourMobile";
import {ExamplesWorksOfMobile} from "@/app/(services)/servicesMobile/_examplesWorksOfMobile";
import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";
import {MOBILE, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";

// Функция для получения данных страницы мобильных сервисов
async function getDataPage() {

    // Формируем URL для запроса
    const url = `${WP}/mobile?acf_format=standard`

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
            canonical: `${OLD_URL}${MOBILE}`,
        },
    };
}

// Основной компонент страницы мобильных сервисов
const ServicesMobile = async () => {
    // Получаем данные страницы
    const dataPage = await getDataPage()
    const data = await dataPage[0].acf
    return (
        // Основной контейнер страницы
        <div>
            {/* Главная секция с заголовком и изображением */}
            <TopSection data={data.main_block} image={<TopImageMobile data={data.main_block}/>}/>
            {/* Вторая секция с преимуществами */}
            <SectionTwoMobile data={data.block_2} />
            {/* Третья секция с описанием */}
            <SectionThreeMobile data={data.block_3}/>
            {/* Четвертая секция с дополнительной информацией */}
            <SectionFourMobile data={data.block_4}/>
            <div id={'mobileExample'}>
               {/* Секция с примерами работ, с ленивой загрузкой */}
               <Suspense fallback={<Loader/>}>
                   <ExamplesWorksOfMobile data={Object.values(data.examples)}/>
               </Suspense>
            </div>
        </div>
    );
};

export default ServicesMobile;