import React from 'react';
import styles from './servicesDetail.module.sass'
import {Htag} from "@/components/Htag";
import {ServiceHeadSection} from "@/app/_servicesDetail/serviceHeadSection/serviceHeadSection";
import {ServiceBodySection} from "@/app/_servicesDetail/serviceBodySection";
import cn from "classnames";

export const ServicesDetail = () => {
    return (
        <section className={styles.main}>
            <article className={cn(styles.item, styles.one)}>
                <ServiceHeadSection element={0}/>
                <ServiceBodySection element={0}/>
            </article>
            <article className={cn(styles.item, styles.two)}>
                <ServiceHeadSection element={1}/>
                <ServiceBodySection element={1}/>
                <div id={'block1'}></div>
            </article>
            <article className={cn(styles.item, styles.three)}>
                <ServiceHeadSection element={2}/>
                <ServiceBodySection element={2}/>
            </article>
            <article className={cn(styles.item, styles.four)}>
                <ServiceHeadSection element={3}/>
                <ServiceBodySection element={3}/>
            </article>
        </section>
    );
};

