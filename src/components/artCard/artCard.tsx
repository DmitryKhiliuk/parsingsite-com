import React from 'react';
import styles from './artCard.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import cn from "classnames";

interface ArtCardPropsType {
    id: string
    url: string
    title: string
    description: string
    type: 'about' | 'pars' | 'monit'
}

export const ArtCard = ({id, url, description, title, type}:ArtCardPropsType) => {
    return (
        <div className={cn(styles.main, type === 'pars' && styles.mainPars)}>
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
            <div className={styles.description}>{type==='monit' ? <Htag tag={'h7'}>{description}</Htag> : description}</div>
        </div>
    );
};

