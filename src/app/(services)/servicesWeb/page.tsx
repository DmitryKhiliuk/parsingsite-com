import React, {Suspense} from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageWeb} from "@/app/(services)/servicesWeb/_topImageWeb";
import {webServiceTopSection} from "@/data/webService";
import {SectionTwoWeb} from "@/app/(services)/servicesWeb/_sectionTwoWeb";
import {SectionThreeWeb} from "@/app/(services)/servicesWeb/_sectionThreeWeb";
import {ExamplesWorksOfWeb} from "@/app/(services)/servicesWeb/_examplesWorksOfWeb";
import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";
import {ExamplesWorks} from "@/app/(services)/servicesParsing/_examplesWorks";


export const metadata: Metadata = {
    title: "Веб приложения",
    description: "Закажите услугу по разработке web-приложения прямо сейчас и получите бесплатную консультацию и индивидуальную Full-time команду!\n",
};

const ServicesWeb = () => {
    return (
        <div>
            <TopSection data={webServiceTopSection} image={<TopImageWeb/>}/>
            <SectionTwoWeb/>
            <SectionThreeWeb/>
            <div id={'exampleWeb'}>
                <Suspense fallback={<Loader/>}>
                    <ExamplesWorksOfWeb/>
                </Suspense>
            </div>

        </div>
    );
};

export default ServicesWeb;