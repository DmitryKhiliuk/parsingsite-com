import styles from './sixSection.module.sass';
import {Htag} from "@/components/Htag";
import Image from "next/image";
import React from "react";

type PropsType = {
    dataSource: any;
}

export const SixSection = ({dataSource}: PropsType) => {
    console.log(dataSource.cards.card_1.list);
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h3'}>{dataSource.title}</Htag></div>
                <div className={styles.cards}>
                    {Object.values(dataSource.cards).map((card: any, index: number) => <div className={styles.card} key={index}>
                        <div className={styles.pic}>
                            <Image
                                src={card.img}
                                alt="img"
                                fill={true}
                                className={styles.img}
                                quality={100}
                                style={{borderRadius: 16, objectFit: 'contain'}}
                            />
                        </div>
                        <div className={styles.cardTitle}><Htag tag={'h7'}>{card.title}</Htag></div>
                        <div className={styles.cardList}>
                            {Object.values(card.list).map((item: any, i: number) => <div key={i} className={styles.cardItem}>
                                <div className={styles.point}></div>
                                <div className={styles.text}>{item}</div>
                            </div>)}
                        </div>
                        <div className={styles.link}><Htag tag={'link'}>Заказать услугу</Htag></div>
                    </div>)}
                </div>
            </div>
        </div>
    );
};

