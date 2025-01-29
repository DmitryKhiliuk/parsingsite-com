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
        slug: string
    }
}

export const CaseCard = ({data}: CaseCardPropsType) => {
    return (
        <Link href={`/cases/${data.slug}`}>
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
                    <div className={styles.lastCardButton}>
                        <Htag tag={'link'}>Читать далее</Htag>
                    </div>
                </div>
            </div>
        </Link>
    );
};

