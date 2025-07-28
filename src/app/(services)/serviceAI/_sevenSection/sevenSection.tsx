import React from 'react';
import styles from './sevenSection.module.sass'
import { Htag } from '@/components/Htag';
import Image from "next/image";

type PropsType = {
    dataSource: any
}

const cardClasses = ['cardGreen', 'cardBlack', 'cardWhite', 'cardBlue'];

export const SevenSection = ({dataSource}: PropsType) => {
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
                </div>
            </div>
        </section>
    );
};




