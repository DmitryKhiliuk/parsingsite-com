import React from 'react';
import styles from './whyUs.module.sass'
import {whyUsData} from "@/data/parserService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {Htag} from "@/components/Htag";

export const WhyUs = () => {
    return (
        <div className={styles.main}>
            <div className={styles.title}><Htag tag={'h2'}>Почему выбирают нас?</Htag></div>
            <div className={styles.cards}>
                {whyUsData.map((el) => {
                    return <InfoCard key={el.id} id={el.id} image={
                        <Image
                            src={el.src}
                            width={40}
                            height={40}
                            alt={el.title}
                        />
                    } title={el.title} text={el.text} type={'service'}/>
                })}
            </div>

        </div>
    );
};

