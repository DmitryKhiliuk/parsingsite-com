import React from 'react';
import {AccordionForMonitoring} from "@/app/(services)/monitoring-cen/_sectionSevenMonitoring/_accordionForMonitoring";
import styles from "@/app/(services)/monitoring-cen/_sectionSevenMonitoring/sectionSevenMonitoring.module.sass";
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {monitoringAccordionData} from "@/data/monitoringSevice";
import {faqData} from "@/app/upload-service/_faqSection/faqData";

export const FaqSection = () => {
    return (
        // Основной контейнер секции мониторинга
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div className={styles.title}>
                            <Htag tag={'h2'}>Часто задаваемые вопросы</Htag>
                        </div>
                    </div>
                    <div className={styles.rightContent}>
                        {/* Аккордеон с пошаговым руководством */}
                        <AccordionForMonitoring data={faqData} type={'faq'}/>
                    </div>
                </div>
            </div>
        </section>
    );
};

