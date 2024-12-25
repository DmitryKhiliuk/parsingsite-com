import React from 'react';
import Image from "next/image";
import styles from './caseCard.module.sass'
import {Htag} from "@/components/Htag";

interface CaseCardPropsType {
    data: {
        title: string,
        short_title: string,
        image: string,
        content: string
    }
}

export const CaseCard = ({data}: CaseCardPropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.image}>
                <Image
                    src={data.image}
                    fill={true}
                    alt="img"
                    className={styles.img}
                    priority={true}
                />
            </div>
            <div className={styles.title}><Htag tag={'h6'}>{data.short_title}</Htag></div>
        </div>
    );
};

