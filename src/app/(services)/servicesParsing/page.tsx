import React, {Suspense} from 'react';
import styles from './servicesParsing.module.sass'
import {TopSection} from "../_topSection";
import {SecondSection} from "@/app/(services)/servicesParsing/_secondSection";
import {Advantages} from "@/app/(services)/servicesParsing/_advantages";
import {Applying} from "@/app/(services)/servicesParsing/_applying";
import {Competitors} from "@/app/(services)/servicesParsing/_competitors";
import {OrderParser} from "@/app/_orderParser";
import {HowItWorks} from "@/app/(services)/servicesParsing/_howItWorks";
import {ExamplesWorks} from "@/app/(services)/servicesParsing/_examplesWorks";
import {WhyUs} from "@/app/(services)/servicesParsing/_whyUs";
import {parserServiceTopSection} from "@/data/parserService";
import {TopImageParsing} from "@/app/(services)/servicesParsing/_topImageParsing";
import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";


export const metadata: Metadata = {
    title: "Парсинг сайтов",
    description: "Закажите услугу парсинга сайта прямо сейчас и получите бесплатную консультацию и индивидуальную Full-time команду!",
};

const servicesParsing = () => {
    return (
        <div className={styles.main}>
            <TopSection data={parserServiceTopSection} image={<TopImageParsing/>}/>
            <SecondSection/>
            <Advantages/>
            <Applying/>
            <Competitors/>
            <HowItWorks/>
            <Suspense fallback={<Loader/>}>
                <ExamplesWorks/>
            </Suspense>
            <WhyUs/>
            <OrderParser/>
        </div>
    );
};

export default servicesParsing;