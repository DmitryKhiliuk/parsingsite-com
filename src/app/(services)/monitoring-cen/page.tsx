import React, {Suspense} from 'react';
import {TopSection} from "../_topSection";

import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";
import {TopImageMonitoring} from "@/app/(services)/monitoring-cen/_topImageMonitoring";
import {SectionTwoMonitoring} from "@/app/(services)/monitoring-cen/_sectionTwoMonitoring";
import {SectionThreeMonitoring} from "@/app/(services)/monitoring-cen/_sectionThreeMonitoring";
import {SectionFourMonitoring} from "@/app/(services)/monitoring-cen/_sectionFourMonitoring";
import {SectionFiveMonitoring} from "@/app/(services)/monitoring-cen/_sectionFiveMonitoring";
import {SectionSixMonitoring} from "@/app/(services)/monitoring-cen/_sectionSixMonitoring";
import {SectionSevenMonitoring} from "@/app/(services)/monitoring-cen/_sectionSevenMonitoring";
import {ExamplesWorksOfMonitoring} from "@/app/(services)/monitoring-cen/_examplesWorksOfMonitoring";
import {MONIT, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";

// Генерация SEO-метаданных для страницы мониторинга цен
async function getDataPage() {

    const url = `${WP}/monitoring?acf_format=standard`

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

// Основной компонент страницы мониторинга цен
export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo;
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${MONIT}`,
        },
    };
}

const ServicesMonitoring = async () => {
    // Получаем данные страницы с сервера
    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    return (
        <div>
            {/* Блок с заголовком и изображением */}
            <TopSection data={data.main_block} image={<TopImageMonitoring data={data.main_block}/>}/>
            {/* Второй блок секции мониторинга */}
            <SectionTwoMonitoring data={data.block_2}/>
            {/* Третий блок секции мониторинга */}
            <SectionThreeMonitoring data={data.block_3}/>
            {/* Блок преимуществ мониторинга */}
            <SectionFourMonitoring/>
            {/* Блок областей применения мониторинга */}
            <SectionFiveMonitoring/>
            {/* Блок "Вклад парсинга цен в продажи" */}
            <SectionSixMonitoring/>
            {/* Блок "Процесс мониторинга цен: пошаговое руководство" */}
            <SectionSevenMonitoring/>
            {/* Блок примеров работ мониторинга */}
            <div id={'exampleMonitoring'}>
                <Suspense fallback={<Loader/>}>
                    <ExamplesWorksOfMonitoring data={Object.values(data.examples)}/>
                </Suspense>
            </div>
        </div>
    );
};

export default ServicesMonitoring;