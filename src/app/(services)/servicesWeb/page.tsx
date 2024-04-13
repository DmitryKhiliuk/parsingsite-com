import React from 'react';
import {TopSection} from "@/app/(services)/_topSection";
import {TopImageMobile} from "@/app/(services)/servicesMobile/_topImageMobile";
import {TopImageWeb} from "@/app/(services)/servicesWeb/_topImageWeb";
import {webServiceTopSection} from "@/data/webService";

const ServicesWeb = () => {
    return (
        <div>
            <TopSection data={webServiceTopSection} image={<TopImageWeb/>}/>
        </div>
    );
};

export default ServicesWeb;