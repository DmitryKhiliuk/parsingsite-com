import React from 'react';
import styles from './priceServ.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import Link from "next/link";

interface PriceServPropsType {
    title: string
    content: {
        title: string
        description: string
        cost: string
        href: string
    }[]
}

const button = <Image
    src="/Button.svg"
    width={40}
    height={40}
    alt="button"
/>

export const PriceServ = ({title, content}: PriceServPropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.title}>{<Htag tag={'h5'}>{title}</Htag>}</div>
            {content.map((el) => {
                return <div key={el.title} className={styles.item}>
                    <div className={styles.subTitle}><Htag tag={'h7'}>{el.title}</Htag></div>
                    <div className={styles.desc}>{el.description}</div>
                    <div className={styles.priceBox}>
                        <div className={styles.price}><Htag tag={'h7'}>{el.cost}</Htag></div>
                        <div className={styles.button}><Link href={`${el.href}`}>{button}</Link></div>
                    </div>
                </div>
            })}
        </div>
    );
};

