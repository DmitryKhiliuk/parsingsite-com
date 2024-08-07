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
            <div className={styles.numb}><Htag tag={'h6'}>{id}</Htag></div>
            <div className={styles.desc}>
                <div className={styles.title}><Htag tag={'h6'}>{title}</Htag></div>
                <div className={styles.text}>{desc}</div>
            </div>
        </div>
    );
};

