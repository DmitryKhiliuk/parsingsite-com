import React from 'react';
import styles from './aboutMian.module.sass'
import {Htag} from "@/components/Htag";

export const AboutMain = () => {
    return (
        <section className={styles.about}>
            <Htag tag={'h1'}>About us</Htag>
        </section>
    );
};

