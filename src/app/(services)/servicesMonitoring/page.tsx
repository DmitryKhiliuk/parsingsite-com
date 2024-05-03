import React, {Suspense} from 'react';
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
import {Loader} from "@/components/loader/loader";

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