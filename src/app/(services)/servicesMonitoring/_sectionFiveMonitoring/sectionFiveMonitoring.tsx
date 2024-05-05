import React from 'react';
import styles from './sectionFiveMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {areaOfMonitoring} from "@/data/monitoringSevice";

export const SectionFiveMonitoring = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <Htag tag={'h2'}>Области применения мониторинга цен</Htag>
                </div>
                <div className={styles.subTitle}>
                    Мониторинг цен актуален для различных секторов экономики, особенно там, где наблюдается высокая конкуренция. Основные индустрии, использующие мониторинг цен:
                </div>
                <ol className={styles.list}>
                    {areaOfMonitoring.map((item) => {
                        return <li key={item.id} className={styles.item}>
                            <div className={styles.numb}><Htag tag={'h6'}>{item.id}</Htag></div>
                            <div className={styles.text}><Htag tag={'h7'}>{item.title}</Htag></div>
                        </li>
                    })}
                </ol>
            </div>
        </section>
    );
};

