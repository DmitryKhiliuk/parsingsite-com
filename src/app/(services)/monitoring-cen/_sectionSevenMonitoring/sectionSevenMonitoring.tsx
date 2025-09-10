import React from 'react';
import styles from './sectionSevenMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {AccordionForMonitoring} from "@/app/(services)/monitoring-cen/_sectionSevenMonitoring/_accordionForMonitoring";
import {monitoringAccordionData} from "@/data/monitoringSevice";

// Компонент SectionSevenMonitoring отвечает за вывод блока "Процесс мониторинга цен: пошаговое руководство"
export const SectionSevenMonitoring = () => {
    return (
        // Основной контейнер секции мониторинга
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}>
                    <Htag tag={'h2'}>Процесс мониторинга цен: пошаговое руководство</Htag>
                </div>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div className={styles.text}>
                            {/* Описание секции */}
                            Мониторинг цен — ключевой инструмент для увеличения продаж и выделения вашего бизнеса среди конкурентов. Правильное сравнение товаров и эффективное управление ценами позволяет не только увеличить прибыль, но и оптимизировать затраты на рекламу, усиливая ваше конкурентное преимущество на рынке.
                        </div>
                        <div className={styles.picture}>
                            {/* Иллюстрация процесса мониторинга */}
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
                        {/* Аккордеон с пошаговым руководством */}
                        <AccordionForMonitoring data={monitoringAccordionData}/>
                    </div>
                </div>
            </div>
        </section>
    );
};
