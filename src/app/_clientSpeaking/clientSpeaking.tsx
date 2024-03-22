'use client'
import React from 'react';
import styles from './clientSpeaking.module.sass'
import {Carousel} from "@/app/_clientSpeaking/carousel";

export const ClientSpeaking = () => {

    return (
        <section className={styles.main}>
            <Carousel />
        </section>
    );
};

