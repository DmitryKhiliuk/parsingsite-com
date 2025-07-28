import React from 'react';
import styles from './sevenSection.module.sass'
import { Htag } from '@/components/Htag';
import Image from "next/image";

type PropsType = {
    dataSource: any
}

const cardClasses = ['cardGreen', 'cardBlack', 'cardWhite', 'cardBlue'];

export const SevenSection = ({dataSource}: PropsType) => {
    console.log(dataSource.cards.card_1.img)
    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <div className={styles.title}>
                    <span><Htag tag={'h3'}>{dataSource.title} <span style={{color: '#60DC00'}}>{dataSource.wrong_title_text}</span></Htag></span>
                </div>

                <div className={styles.cards}>
                    {Object.values(dataSource.cards).map((card: any, index: number) =>
                        <div className={`${styles.card} ${styles[cardClasses[index]]} ${index % 2 !== 0 ? styles.rotateRightStrong : styles.rotateLeftStrong}`} key={index}>
                            <div className={styles.icon}>
                                <Image
                                    src={card.img}
                                    alt="img"
                                    fill={true}
                                    className={styles.img}
                                    quality={100}
                                    style={{borderRadius: 16, objectFit: 'contain'}}
                                />
                            </div>
                            <div className={styles.card_title}><Htag tag={'h7'}>{card.title_card}</Htag></div>
                            <div className={styles.catd_text}>{card.text}</div>
                        </div>
                    )}
                    {/*<div className={`${styles.card} ${styles.cardGreen} ${styles.rotateLeftStrong}`}>
                        <div className={styles.icon}>
                             <Image
                                src={dataSource.cards.card_1.img}
                                alt="img"
                                fill={true}
                                className={styles.img}
                                quality={100}
                                style={{borderRadius: 16, objectFit: 'contain'}}
                            />
                        </div>
                        <h3>Доказанный опыт</h3>
                        <p>
                            Свыше 4 лет в разработке ИИ-решений и машинного обучения. Наши
                            технологии используются во многих передовых компаниях.
                        </p>
                    </div>

                    <div className={`${styles.card} ${styles.cardBlack} ${styles.rotateRightStrong}`}>
                        <div className={styles.icon}>
                            <img src="/icons/stars.svg" alt="Экспертность"/>
                        </div>
                        <h3>Экспертный уровень</h3>
                        <p>
                            Каждый член команды — профи в анализе данных, обработке текстов
                            (NLP), CV и разработке AI-решений.
                        </p>
                    </div>

                    <div className={`${styles.card} ${styles.cardWhite} ${styles.rotateLeftLight}`}>
                        <div className={styles.icon}>
                            <img src="/icons/chart.svg" alt="Вклад"/>
                        </div>
                        <h3>Измеримый вклад</h3>
                        <p>
                            Мы не просто создаем ИИ — мы решаем критически важные задачи.
                        </p>
                    </div>

                    <div className={`${styles.card} ${styles.cardBlue} ${styles.rotateRightLight}`}>
                        <div className={styles.icon}>
                            <img src="/icons/document.svg" alt="Экспертиза"/>
                        </div>
                        <h3>Признанная экспертиза</h3>
                        <p>
                            Наши специалисты — не просто практики, но и авторы научных работ,
                            представленных в международных базах данных. Их разработки
                            становятся частью академического дискурса.
                        </p>
                    </div>*/}
                </div>
            </div>
        </section>
    );
};




