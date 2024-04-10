import React from 'react';
import styles from './aboutCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Link from "next/link";

interface AboutCardPropsType {
    img: string
    title: string
    desc: string
}

export const AboutCard = ({img, title, desc}: AboutCardPropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.cardText}>
                <div className={styles.textBox}>
                    <div className={styles.title}><Htag tag={'h4'}>{title}</Htag></div>
                    <div className={styles.desc}>{desc}</div>
                </div>
                <div className={styles.button}><Link href={'#'}><Htag tag={'link'}>Узнать цены</Htag></Link></div>
            </div>
            <div className={styles.cardImage}>
                <Image
                    src={img}
                    fill={true}
                    alt="about"
                    className={styles.img}
                    quality={100}
                />
            </div>
        </div>
    );
};

