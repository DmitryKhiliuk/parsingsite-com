import React from 'react';
import styles from './infoCard.module.sass'
import {Htag} from "@/components/Htag";

interface InfoCardPropsType {
    id: string
    image: React.JSX.Element
    title: string
    text: string
    type: 'price' | 'service'
}

export const InfoCard = ({id, image, title, text, type}: InfoCardPropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.header}>
                <div className={styles.img}>{image}</div>
                <div className={styles.numb}><Htag tag={'h6'}>{id}</Htag></div>
            </div>
            <div className={styles.title}><Htag tag={'h7'}>{title}</Htag></div>
            <div className={styles.text}>{text}</div>
        </div>
    );
};

