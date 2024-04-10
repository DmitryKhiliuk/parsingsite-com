import React from 'react';
import styles from './clientSpeakingCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import cn from "classnames";

interface CardPropsType {
    img: string
    title: string
    desc: string
}

export const ClientSpeakingCard = ({img, title, desc}: CardPropsType) => {



    return (
        <div className={styles.main} >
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
                <Htag tag={'h6'}>{title}</Htag>
                <p>{desc}</p>
            </div>
        </div>
    );
};

