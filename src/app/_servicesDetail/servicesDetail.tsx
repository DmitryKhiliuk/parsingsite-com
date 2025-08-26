import React from 'react';
import styles from './servicesDetail.module.sass'
import {ServiceHeadSection} from "@/app/_servicesDetail/serviceHeadSection/serviceHeadSection";
import {ServiceBodySection} from "@/app/_servicesDetail/serviceBodySection";
import cn from "classnames";
import {AI, MOBILE, MONIT, PARS, WEB} from "@/const/routes";

const ServicesDetail = ({data}:any) => {
    // Основной контейнер секции услуг
    return (
        <section className={styles.main}>
            {/* Первый блок услуги: Парсинг */}
            <article className={cn(styles.item, styles.one)} id={'el_3'}>
                <ServiceHeadSection element={0} name={data.serv_1.name}/>
                <ServiceBodySection element={0} href={PARS} data={data.serv_1}/>
            </article>
            {/* Второй блок услуги: Мониторинг */}
            <article className={cn(styles.item, styles.two)}>
                <ServiceHeadSection element={1} name={data.serv_2.name}/>
                <ServiceBodySection element={1} href={MONIT} data={data.serv_2}/>
                <div id={'block1'}></div>
            </article>
            {/* Третий блок услуги: Мобильные решения */}
            <article className={cn(styles.item, styles.three)}>
                <ServiceHeadSection element={2} name={data.serv_3.name}/>
                <ServiceBodySection element={2} href={MOBILE} data={data.serv_3}/>
            </article>
            {/* Четвертый блок услуги: Веб-приложения */}
            <article className={cn(styles.item, styles.four)}>
                <ServiceHeadSection element={3} name={data.serv_4.name}/>
                <ServiceBodySection element={3} href={WEB} data={data.serv_4}/>
            </article>
            {/* Пятый блок услуги: Искусственный интеллект */}
            <article className={cn(styles.item, styles.five)}>
                <ServiceHeadSection element={4} name={data.serv_5.name}/>
                <ServiceBodySection element={4} href={AI} data={data.serv_5}/>
            </article>
        </section>
    );
};
export default ServicesDetail;
