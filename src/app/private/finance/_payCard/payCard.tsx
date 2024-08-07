import React, {useState} from 'react';
import Image from "next/image";
import styles from './payCard.module.sass'
import {Htag} from "@/components/Htag";
import cn from "classnames";

interface PayCardPropsType {
    title: string
    url: string
    active: boolean
}

export const PayCard = ({title,url, active}:PayCardPropsType) => {


    return (
        <div className={cn(styles.card, active && styles.active)}>
            <div className={styles.image}>
                <Image
                    src={url}
                    fill={true}
                    alt="about"
                    className={styles.img}
                    quality={100}
                />
            </div>
            <div className={styles.title}><Htag tag={'link'}>{title}</Htag></div>
        </div>
    );
};

