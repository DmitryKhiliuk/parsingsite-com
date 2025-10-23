import React from 'react';
import styles from './sevenSection.module.sass'
import {Htag} from '@/components/Htag';
import Image from "next/image";

type PropsType = {
    dataSource: {
        title: string,
        wrong_title_text: string,
        cards: {
            img: string,
            title_card: string,
            text: string,
        }
    }
}

// Массив классов для карточек
const cardClasses = ['cardGreen', 'cardBlack', 'cardWhite', 'cardBlue'];

// Основной компонент секции
export const SevenSection = ({dataSource}: PropsType) => {
    return (
        // Обертка секции
        <section className={styles.wrapper}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}>
                    <span><Htag tag={'h3'}>{dataSource.title} <span
                        style={{color: '#60DC00'}}>{dataSource.wrong_title_text}</span></Htag></span>
                </div>

                {/* Карточки секции */}
                <div className={styles.cards}>
                    {Object.values(dataSource.cards).map((card: any, index: number) =>
                        // Карточка с динамическими классами и поворотом
                        <div
                            className={`${styles.card} ${styles[cardClasses[index]]} ${index % 2 !== 0 ? styles.rotateRightStrong : styles.rotateLeftStrong}`}
                            key={index}>
                            {/* Иконка карточки */}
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
                            {/* Заголовок карточки */}
                            <div className={styles.card_title}><Htag tag={'h7'}>{card.title_card}</Htag></div>
                            {/* Текст карточки */}
                            <div className={styles.catd_text}>{card.text}</div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};
