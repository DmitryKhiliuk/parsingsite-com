import React, {Suspense} from 'react';
import {TopSection} from "../_topSection";
import {monitoringServiceTopSection} from "@/data/monitoringSevice";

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

export const metadata: Metadata = {
    title: "Мониторинг цен",
    description: "Закажите услугу по разработке программного обеспечения для мониторинга цен прямо сейчас и получите бесплатную консультацию и индивидуальную Full-time команду!\n",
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
                <Suspense fallback={<Loader/>}>
                    <ExamplesWorksOfMonitoring/>
                </Suspense>
            </div>
        </div>
    );
};

export default ServicesMonitoring;