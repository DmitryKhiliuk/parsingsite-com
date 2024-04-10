'use client'
import React from 'react';
import styles from './clientSpeaking.module.sass'
import {CarouselComponent} from "@/components/carouselComponent";


export const ClientSpeaking = () => {

    return (
        <section className={styles.main}>
            <CarouselComponent />
        </section>
    );
};

