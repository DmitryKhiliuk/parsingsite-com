import React from 'react';
import styles from './serviceHeadSection.module.sass'
import {Htag} from "@/components/Htag";
import {Property} from "csstype";
import cn from "classnames";




export const ServiceHeadSection = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.title}>
                        <div className={styles.numb}>
                            <Htag tag={'h5'}>01</Htag>
                        </div>
                        <Htag tag={'h6'}>ПАРСИНГ САЙТОВ</Htag>
                    </div>
                    <div className={styles.label}>
                        <span></span>
                        <Htag tag={'h7'}>НАШИ УСЛУГИ</Htag>
                    </div>
                </header>
            </div>
        </section>
    );
};

