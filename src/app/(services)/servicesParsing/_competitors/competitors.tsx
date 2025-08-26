import React from 'react';
import styles from './competitors.module.sass'
import {Htag} from "@/components/Htag";
import {competitorsSection} from "@/data/parserService";
import Image from "next/image";

// Тип пропсов для компонента секции конкурентов
interface CompetitorsInterface {
    data: any
}

export const Competitors = ({data}: CompetitorsInterface) => {
    return (
        // Основная секция конкурентов
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}>
                    <Htag tag={'h2'}>{data.title}</Htag>
                </div>
                {/* Список карточек конкурентов */}
                <div className={styles.cards}>
                    {Object.values(data.items).map((el: any) => {
                        return <div key={el.id} className={styles.item}>
                            {/* Картинка конкурента */}
                            <div className={styles.image}>{
                                <Image
                                    src={el.url}
                                    width={40}
                                    height={40}
                                    alt={el.title}
                                />
                            }</div>
                            {/* Декоративная линия между картинкой и заголовком */}
                            <div className={styles.line}></div>
                            {/* Заголовок карточки конкурента */}
                            <div className={styles.titleCard}>
                                <Htag tag={'h3cards'}>{el.title}</Htag>
                            </div>

                        </div>
                    })}
                </div>
            </div>
        </section>
    );
};
