import React from 'react';
import Image from "next/image";
import styles from './caseCard.module.sass'
import {Htag} from "@/components/Htag";
import dayjs from "dayjs";
import Link from "next/link";

export interface CaseCardPropsType {
    data: {
        id: number
        title: string,
        short_title: string,
        image: string,
        content: string,
        description: string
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
            <div className={styles.rightPanel}>
                <div className={styles.title}><Htag tag={'h7'}>{data.short_title}</Htag></div>
                <div className={styles.desc}>{data.description}</div>
                <div className={styles.lastCardButton}><Link
                    href={`/cases/${data.id}`}><Htag tag={'link'}>Читать
                    далее</Htag></Link></div>
            </div>
        </div>
    );
};

