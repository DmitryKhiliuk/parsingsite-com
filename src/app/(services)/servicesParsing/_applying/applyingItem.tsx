import React from 'react';
import styles from './applyngItem.module.sass'
import {Htag} from "@/components/Htag";

interface ApplyingItemPropsType {
    id: string
    title: string
    desc: string
}

export const ApplyingItem = ({id, title, desc}:ApplyingItemPropsType) => {
    return (
        <div className={styles.item}>
            <p className={styles.numb}>{id}</p>
            <div className={styles.desc}>
                <div className={styles.title}><Htag tag={'h3accord'}>{title}</Htag></div>
                <div className={styles.text}>{desc}</div>
            </div>
        </div>
    );
};

