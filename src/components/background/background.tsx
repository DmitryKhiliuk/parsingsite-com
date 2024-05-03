'use client'
import React, {useEffect, useState} from 'react';
import styles from './background.module.sass'
import {Htag} from "@/components/Htag";

export const Background = () => {

    const [count, setCount] = useState(0)


    useEffect(() => {
        setTimeout(() => {
            if (count < 100) setCount(count + 10)
            if (count >= 100) setCount(100)
        }, 10)
    }, [count]);

    return (
        <div className={styles.background}>
            <span className={styles.text}><Htag tag={'h2'}>parsingsite.ru</Htag></span>
            <span className={styles.loader}><Htag tag={'h2'}>{`${count} %`}</Htag></span>
            <span className={styles.item1}></span>
            <span className={styles.item2}></span>
            <span className={styles.item3}></span>
            <span className={styles.item4}></span>
            <span className={styles.item5}></span>
            <span className={styles.item6}></span>
            <span className={styles.item7}></span>
            <span className={styles.item8}></span>
            <span className={styles.item9}></span>
            <span className={styles.item10}></span>
        </div>
    );
};

