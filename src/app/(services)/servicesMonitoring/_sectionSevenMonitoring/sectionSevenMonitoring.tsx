import React from 'react';
import styles from './sectionSevenMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {
    AccordionForMonitoring
} from "@/app/(services)/servicesMonitoring/_sectionSevenMonitoring/_accordionForMonitoring";

export const SectionSevenMonitoring = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <Htag tag={'h2'}>Процесс мониторинга цен: пошаговое руководство</Htag>
                </div>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div className={styles.text}>
                            Мониторинг цен — ключевой инструмент для увеличения продаж и выделения вашего бизнеса среди конкурентов. Правильное сравнение товаров и эффективное управление ценами позволяет не только увеличить прибыль, но и оптимизировать затраты на рекламу, усиливая ваше конкурентное преимущество на рынке.
                        </div>
                        <div className={styles.picture}>
                            <Image
                                src={'/services/monitoring/lastImage.svg'}
                                fill={true}
                                alt="monit"
                                className={styles.img}
                                quality={100}
                            />
                        </div>
                    </div>
                    <div className={styles.rightContent}>
                        <AccordionForMonitoring/>
                    </div>
                </div>
            </div>
        </section>
    );
};

