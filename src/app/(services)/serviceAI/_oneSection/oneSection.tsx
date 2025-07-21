import React from 'react';
import Image from "next/image";
import styles from './oneSection.module.sass';
import {Htag} from "@/components/Htag";
import {ServiceAiForm} from "@/app/(services)/serviceAI/_oneSection/serviceAIForm";

export const OneSection = () => {

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <Htag tag={'h3'}>Закажите искусственный интеллект (ИИ) для бизнеса!</Htag>
                        <Htag tag={'h7'}>Решим вашу задачу с использованием алгоритмов машинного обучения (ML) быстро и
                            качественно!</Htag>
                        <div className={styles.item}>
                            <div className={styles.point}/>
                            Экономьте до 100% затрат на персонал
                        </div>
                        <div className={styles.item}>
                            <div className={styles.point}/>
                            Получайте результаты обработки данных до 10 000% быстрее
                        </div>
                        <div className={styles.item}>
                            <div className={styles.point}/>
                            Получите решения с ИИ
                        </div>
                        <div className={styles.item}>
                            <div className={styles.point}/>
                            Опередите конкурентов
                        </div>
                        <div>
                            <ServiceAiForm/>
                        </div>
                    </div>

                    <div className={styles.rightContent}>
                        <Image
                            src="/ai_pic/brain.png"
                            fill={true}
                            alt="brain"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
