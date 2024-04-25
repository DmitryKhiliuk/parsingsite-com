import React from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageWeb} from "@/app/(services)/servicesWeb/_topImageWeb";
import {webServiceTopSection} from "@/data/webService";
import {SectionTwoWeb} from "@/app/(services)/servicesWeb/_sectionTwoWeb";
import {SectionThreeWeb} from "@/app/(services)/servicesWeb/_sectionThreeWeb";
import {ExamplesWorksOfWeb} from "@/app/(services)/servicesWeb/_examplesWorksOfWeb";
import type {Metadata} from "next";


export const metadata: Metadata = {
    title: "parsingsite.ru",
    description: "Ищете парсер сайтов для сбора данных или товаров с сайтов конкурентов? Закажите парсинг сайтов в таблицу Ексель, CSV JSON у нас со скидкой!",
};

const ServicesWeb = () => {
    return (
        <div>
            <TopSection data={webServiceTopSection} image={<TopImageWeb/>}/>
            <SectionTwoWeb/>
            <SectionThreeWeb/>
            <div id={'exampleWeb'}>
                <ExamplesWorksOfWeb/>
            </div>

        </div>
    );
};

export default ServicesWeb;