'use client'
import React from 'react';
import styles from './clientSpeaking.module.sass'
import {Carousel} from "@/app/_clientSpeaking/carousel";
import {Htag} from "@/components/Htag";
import PageDown from '../../../public/sliderIcons/pageDown.svg'
import PageUp from '../../../public/sliderIcons/pageUp.svg'
import cn from "classnames";
export const ClientSpeaking = () => {

    const prevPage = () => {

    }

    const nextPage = () => {

    }


    return (
        <section className={styles.main}>
            <Carousel />
        </section>
    );
};

