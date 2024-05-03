import React from 'react';
import styles from './servicesDetail.module.sass'
import {ServiceHeadSection} from "@/app/_servicesDetail/serviceHeadSection/serviceHeadSection";
import {ServiceBodySection} from "@/app/_servicesDetail/serviceBodySection";
import cn from "classnames";
import {MOBILE, MONIT, PARS, WEB} from "@/const/routes";

export const ServicesDetail = () => {
    return (
        <section className={styles.main}>
            <article className={cn(styles.item, styles.one)}>
                <ServiceHeadSection element={0}/>
                <ServiceBodySection element={0} href={PARS}/>
            </article>
            <article className={cn(styles.item, styles.two)}>
                <ServiceHeadSection element={1}/>
                <ServiceBodySection element={1} href={MONIT}/>
                <div id={'block1'}></div>
            </article>
            <article className={cn(styles.item, styles.three)}>
                <ServiceHeadSection element={2}/>
                <ServiceBodySection element={2} href={MOBILE}/>
            </article>
            <article className={cn(styles.item, styles.four)}>
                <ServiceHeadSection element={3}/>
                <ServiceBodySection element={3} href={WEB}/>
            </article>
        </section>
    );
};

