import React from 'react';
import styles from './ClientSpeakingCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import cn from "classnames";

interface CardPropsType {
    img: string
    title: string
    desc: string
}

export const ClientSpeakingCard = ({img, title, desc}: CardPropsType) => {

    const hoverIcon = <Image
        src={'/lupa.svg'}
        fill={true}
        objectFit={'contain'}
        alt="hover"
        className={styles.bg}
        quality={100}
    />

    return (
        <div className={styles.main}>
            {/*<div className={cn(styles.hoverIcon, styles.icon)}>{hoverIcon}</div>*/}
            <div className={cn(styles.card, (!title || !desc) && styles.onlyCard)}>
                <Image
                    src={img}
                    fill={true}
                    objectFit={'contain'}
                    alt="srvice1"
                    className={styles.img}
                    quality={100}
                />

            </div>
            <div className={styles.text}>
                <p className={styles.title}>{title}</p>
                <p>{desc}</p>
            </div>
        </div>
    );
};

