import React from 'react';
import {TopSection} from "../_topSection";
import {monitoringServiceTopSection} from "@/data/monitoringSevice";
import {TopImageMonitoring} from "@/app/(services)/servicesMonitoring/_topImageMonitoring";
import {SectionTwoMonitoring} from "@/app/(services)/servicesMonitoring/_sectionTwoMonitoring";
import {SectionThreeMonitoring} from "@/app/(services)/servicesMonitoring/_sectionThreeMonitoring";
import {SectionFourMonitoring} from "@/app/(services)/servicesMonitoring/_sectionFourMonitoring";
import {SectionFiveMonitoring} from "@/app/(services)/servicesMonitoring/_sectionFiveMonitoring";
import {SectionSixMonitoring} from "@/app/(services)/servicesMonitoring/_sectionSixMonitoring";
import {SectionSevenMonitoring} from "@/app/(services)/servicesMonitoring/_sectionSevenMonitoring";
import {ExamplesWorksOfMonitoring} from "@/app/(services)/servicesMonitoring/_examplesWorksOfMonitoring";
import type {Metadata} from "next";

export const metadata: Metadata = {
    title: "parsingsite.ru",
    description: "Ищете парсер сайтов для сбора данных или товаров с сайтов конкурентов? Закажите парсинг сайтов в таблицу Ексель, CSV JSON у нас со скидкой!",
};

const ServicesMonitoring = () => {
    return (
        <div>
            <TopSection data={monitoringServiceTopSection} image={<TopImageMonitoring/>}/>
            <SectionTwoMonitoring/>
            <SectionThreeMonitoring/>
            <SectionFourMonitoring/>
            <SectionFiveMonitoring/>
            <SectionSixMonitoring/>
            <SectionSevenMonitoring/>
            <div id={'exampleMonitoring'}>
                <ExamplesWorksOfMonitoring/>
            </div>
        </div>
    );
};

export default ServicesMonitoring;