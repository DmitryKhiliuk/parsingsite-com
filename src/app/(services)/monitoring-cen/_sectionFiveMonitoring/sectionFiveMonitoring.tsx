import React from 'react';
import styles from './sectionFiveMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {areaOfMonitoring} from "@/data/monitoringSevice";

// Компонент SectionFiveMonitoring отвечает за вывод блока "Области применения мониторинга цен"
export const SectionFiveMonitoring = () => {
    return (
        // Основной контейнер секции применения мониторинга
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}>
                    <Htag tag={'h2'}>Области применения мониторинга цен</Htag>
                </div>
                {/* Подзаголовок секции */}
                <div className={styles.subTitle}>
                    Мониторинг цен актуален для различных секторов экономики, особенно там, где наблюдается высокая конкуренция. Основные индустрии, использующие мониторинг цен:
                </div>
                {/* Список областей применения мониторинга */}
                <ol className={styles.list}>
                    {areaOfMonitoring.map((item) => {
                        return <li key={item.id} className={styles.item}>
                            <p className={styles.numb}>{item.id}</p>
                            <div className={styles.text}><Htag tag={'h7'}>{item.title}</Htag></div>
                        </li>
                    })}
                </ol>
            </div>
        </section>
    );
};
