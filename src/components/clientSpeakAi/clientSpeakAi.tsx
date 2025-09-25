import React from 'react';
import styles from './clientSpeakAi.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {Rating} from "primereact/rating";
import Link from "next/link";

type PropsType = {
    img: string
    name: string
    date: string
    rating: number
    link: string
    text: string
}

export const ClientSpeakAi = ({img, link, rating, name, date, text}: PropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.top_block}>
                <div className={styles.pic}>
                    <Image
                        src={img}
                        alt="client"
                        width={56}
                        height={56}
                        className={styles.img}
                        quality={100}
                    />
                </div>
                <div className={styles.auth}>
                    <div className={styles.name}>{name}</div>
                    <div className={styles.date}>{date}</div>
                </div>
            </div>
            <div className={styles.rate_block}>
                <Image
                    src={'/ai_pic/cards_pic/brackets.png'}
                    alt="brackets"
                    width={40}
                    height={40}
                    quality={100}
                />
                <div><Rating value={rating} readOnly cancel={false}/></div>
            </div>
            <div className={styles.text}>{text}</div>
            {link && link !== '#' &&  <Link href={link} className={styles.link}><Htag tag={'link'}>Ссылка на кейс</Htag></Link>}
        </div>
    );
};

