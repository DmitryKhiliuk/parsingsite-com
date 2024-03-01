import React from 'react';
import styles from './servicesDetail.module.sass'
import {Htag} from "@/components/Htag";
import {ServiceHeadSection} from "@/app/_servicesDetail/serviceHeadSection/serviceHeadSection";
import {ServiceBodySection} from "@/app/_servicesDetail/serviceBodySection";

export const ServicesDetail = () => {
    return (
        <section className={styles.main}>
            <div className={styles.one}><ServiceHeadSection/></div>
            <ServiceBodySection/>
            <div className={styles.two}><ServiceHeadSection/></div>
            <ServiceBodySection/>
            <div className={styles.three}><ServiceHeadSection/></div>
            <ServiceBodySection/>
            <div className={styles.four}><ServiceHeadSection/></div>
            <ServiceBodySection/>

        </section>
    );
};

