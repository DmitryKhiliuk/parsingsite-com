import React from 'react';
import styles from './infoCard.module.sass'
import {Htag} from "@/components/Htag";
import cn from "classnames";

interface InfoCardPropsType {
    id: string
    image: React.JSX.Element
    title: string
    text: string
    type: 'price' | 'service',
    size?: string,
}

export const InfoCard = ({id, image, title, text, type, size}: InfoCardPropsType) => {
    return (
        <div className={cn(styles.main, size === 'large' && styles.large)}>
            <div className={styles.header}>
                <div className={styles.img}>{image}</div>
                <p className={styles.numb}>{id}</p>
            </div>
            <div className={styles.title}><Htag tag={'h3cards'}>{title}</Htag></div>
            <div className={styles.text}>{text}</div>
        </div>
    );
};

