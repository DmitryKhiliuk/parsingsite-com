import React from 'react';
import styles from './serviceBodySection.module.sass'
import Image from "next/image"
export const ServiceBodySection = () => {

    const colImg = <Image
        src="/tableColumn.svg"
        width={768}
        height={548}
        alt="colImg"
    />

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.info}>
                        <div className={styles.text}>
                            <div className={styles.descripton}>
                                Парсинг — это автоматизированный сбор информации с сайта при помощи специальных программы. Эта программа называется парсер и её задачей является сбор информации с сайта в соответствии с заданными параметрами.
                            </div>
                            <div className={styles.list}>
                                <div className={styles.item}>
                                    <div className={styles.point}></div>
                                    <div className={styles.title}>Бизнесы и предприниматели</div>
                                </div>
                                <div className={styles.body}>
                                    Для анализа конкурентов, ценообразования, сбора рыночной информации.
                                </div>
                                <div className={styles.item}>
                                    <div className={styles.point}></div>
                                    <div className={styles.title}>Маркетологи и рекламные агентства</div>
                                </div>
                                <div className={styles.body}>
                                    Для изучения и анализа поведения потребителей, трендов в отрасли, ценовой политики конкурентов и т.д.
                                </div>
                                <div className={styles.item}>
                                    <div className={styles.point}></div>
                                    <div className={styles.title}>Финансовые аналитики</div>
                                </div>
                                <div className={styles.body}>
                                    Для сбора финансовой информации, анализа рынка, изменения цен и инвестиционных возможностей.
                                </div>
                                <div className={styles.item}>
                                    <div className={styles.point}></div>
                                    <div className={styles.title}>Юристы и консультанты</div>
                                </div>
                                <div className={styles.body}>
                                    Для сбора информации и данных для исследований и анализа правовых вопросов.
                                </div>
                            </div>

                        </div>
                        <div className={styles.buttons}>

                        </div>
                    </div>
                    <div className={styles.picture}>
                        {colImg}
                    </div>

                </div>
            </div>
        </div>
    );
};

