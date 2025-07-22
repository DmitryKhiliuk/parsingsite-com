import React from 'react';
import Image from "next/image";
import styles from './oneSection.module.sass';
import {Htag} from "@/components/Htag";
import {ServiceAiForm} from "@/app/(services)/serviceAI/_oneSection/serviceAIForm";
import {CrumbsType} from "@/types/types";
import {MAIN} from "@/const/routes";
import {BreadCrumbs} from "@/components/BreadCrumbs";

export const OneSection = () => {
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Заказать искусственный интеллект', url: ''},
    ]
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div><Htag tag={'h3'}>Закажите искусственный интеллект (ИИ) для бизнеса!</Htag></div>
                        <div style={{marginTop: 16, marginBottom: 11}}><Htag tag={'h7'}>Решим вашу задачу с
                            использованием алгоритмов машинного обучения (ML) быстро и
                            качественно!</Htag></div>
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
                            <p className={styles.text}>Оставляя данные вы соглашаетесь с политикой обработки
                                персональных данных и публичной офертой</p>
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
