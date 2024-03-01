import React from 'react';
import styles from './ourServices.module.sass'
import {Htag} from "@/components/Htag";

export const OurServices = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <Htag tag={'h2'}>Наши услуги</Htag>
                </header>
                <nav className={styles.cards}>

                </nav>
            </div>
        </section>
    );
};

