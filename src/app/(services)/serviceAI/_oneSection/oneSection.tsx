import React from 'react';
import Image from "next/image";
import styles from './oneSection.module.sass';
import {Htag} from "@/components/Htag";
import {ServiceAiForm} from "@/app/(services)/serviceAI/_oneSection/serviceAIForm";
import {CrumbsType} from "@/types/types";
import {MAIN} from "@/const/routes";
import {BreadCrumbs} from "@/components/BreadCrumbs";

// Тип пропсов для компонента
type OneSectionProps = {
    data: any
}

// Основной компонент секции
export const OneSection = ({data}: OneSectionProps) => {
    // Массив хлебных крошек для навигации
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Заказать искусственный интеллект', url: ''},
    ]

    return (
        // Обертка секции
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Хлебные крошки */}
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                {/* Основной контент секции */}
                <div className={styles.content}>
                    {/* Левая часть с заголовками, списком и формой */}
                    <div className={styles.leftContent}>
                        {/* Заголовок */}
                        <div><Htag tag={'h3'}>{data.main_title}</Htag></div>
                        {/* Подзаголовок */}
                        <div style={{marginTop: 16, marginBottom: 11}}><Htag tag={'h7'}>{data.sub_title}</Htag></div>
                        {/* Список преимуществ/пунктов */}
                        <ol>
                            {Object.values(data.list).map((el: any, index: number) => {
                            return <div className={styles.item} key={index}><div className={styles.point}/>{el}</div>
                        })}
                        </ol>
                        {/* Форма заказа */}
                        <div>
                            <ServiceAiForm tasks={Object.values(data.tasks)}/>
                        </div>
                    </div>

                    {/* Правая часть с изображением */}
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
