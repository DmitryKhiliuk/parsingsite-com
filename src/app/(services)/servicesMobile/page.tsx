import React from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {mobileServiceTopSection} from "@/data/mobileService";
import {TopImageMobile} from "@/app/(services)/servicesMobile/_topImageMobile";
import {SectionTwoMobile} from "@/app/(services)/servicesMobile/_sectionTwoMobile";
import {SectionThreeMobile} from "@/app/(services)/servicesMobile/_sectionThreeMobile";
import {SectionFourMobile} from "@/app/(services)/servicesMobile/_sectionFourMobile";
import {ExamplesWorksOfMobile} from "@/app/(services)/servicesMobile/_examplesWorksOfMobile";
import type {Metadata} from "next";

export const metadata: Metadata = {
    title: "Парсинг мобильных приложений",
    description: "Закажите услугу парсинга мобильных приложений прямо сейчас и получите бесплатную консультацию и индивидуальную Full-time команду!",
};

const ServicesMobile = () => {
    return (
        <div>
            <TopSection data={mobileServiceTopSection} image={<TopImageMobile/>}/>
            <SectionTwoMobile/>
            <SectionThreeMobile/>
            <SectionFourMobile/>
            <div id={'mobileExample'}>
                <ExamplesWorksOfMobile/>
            </div>

        </div>
    );
};

export default ServicesMobile;