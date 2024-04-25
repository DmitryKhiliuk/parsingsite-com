import React from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageWeb} from "@/app/(services)/servicesWeb/_topImageWeb";
import {webServiceTopSection} from "@/data/webService";
import {SectionTwoWeb} from "@/app/(services)/servicesWeb/_sectionTwoWeb";
import {SectionThreeWeb} from "@/app/(services)/servicesWeb/_sectionThreeWeb";
import {ExamplesWorksOfWeb} from "@/app/(services)/servicesWeb/_examplesWorksOfWeb";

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