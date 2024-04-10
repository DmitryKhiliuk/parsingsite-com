'use client'
import React from 'react';
import styles from './clientSpeaking.module.sass'
import {CarouselComponent} from "@/components/carouselComponent";
import {clientCard} from "@/data/clientSpeak";


export const ClientSpeaking = () => {

    return (
        <section className={styles.main}>
            <CarouselComponent data={clientCard} title={'Что наши клиенты говорят о нас'} comp={'client'}/>
        </section>
    );
};

