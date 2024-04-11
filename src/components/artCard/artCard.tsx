import React from 'react';
import styles from './artCard.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";

interface ArtCardPropsType {
    id: string
    url: string
    title: string
    description: string
}

export const ArtCard = ({id, url, description, title}:ArtCardPropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.id}><Htag tag={'h6'}>{id}</Htag></div>
            <div className={styles.url}>
                <Image
                    src={url}
                    fill={true}
                    alt="about"
                    className={styles.img}
                    quality={100}
                />
            </div>
            <div className={styles.title}><Htag tag={'h6'}>{title}</Htag></div>
            <div className={styles.description}>{description}</div>
        </div>
    );
};

