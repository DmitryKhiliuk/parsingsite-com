'use client'
import React from 'react';
import styles from './clientSpeaking.module.sass'
import {CarouselComponent} from "@/components/carouselComponent";
import {clientCard} from "@/data/clientSpeak";


const ClientSpeaking = ({data}:any) => {

    return (
        <section className={styles.main}>
            <CarouselComponent data={Object.values(data.clients)} title={data.title} comp={'client'}/>
        </section>
    );
};

export default ClientSpeaking;
