import React from 'react';
import styles from './imageCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";

interface ImageCardPropsType {
    url: string
    title: string
    desc: string

}

export const ImageCard = ({url, title, desc}: ImageCardPropsType) => {
    return (
        <div className={styles.main}>
            <Image
                src={url}
                alt={'customer'}
                width={453}
                height={580}
                className={styles.image}
                style={{
                    objectFit: 'cover',
                    mixBlendMode: 'multiply'
                }}
            />
            <div className={styles.content}>
                <div><Htag tag={'h3'}>{title}</Htag></div>
                <div><Htag tag={'h7'}>{desc}</Htag></div>
            </div>
        </div>
    );
};
