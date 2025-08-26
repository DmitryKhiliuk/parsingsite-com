import React from 'react';
import styles from './sectionTwoMonitoring.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";

interface TopImageMonitoringPropsType {
    data: {
        title: string
        text: string
        image: string
    }
}

// Компонент SectionTwoMonitoring отвечает за вывод второго блока секции мониторинга цен
export const SectionTwoMonitoring = ({data}:TopImageMonitoringPropsType) => {
    // htmlText — HTML-контент описания секции
    const htmlText = <div dangerouslySetInnerHTML={{ __html: data.text }}/>

    return (
        // Основной контейнер секции мониторинга
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Блок с изображением мониторинга */}
                    <div className={styles.leftContent}>
                        <Image
                            src={data.image}
                            fill={true}
                            alt="monit"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                    {/* Блок с заголовком и описанием */}
                    <div className={styles.rightContent}>
                        <div className={styles.title}>
                            <Htag tag={'h2'}>{data.title}</Htag>
                        </div>
                        <div className={styles.text}>
                            {htmlText}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};