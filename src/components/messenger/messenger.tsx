// Компонент Messenger: выводит список мессенджеров с иконками и ссылками
import React from 'react';
import styles from './messenger.module.sass'
import {addressForMessenger} from "@/data/address";
import Image from "next/image";
import Link from "next/link";

const Messenger = () => {
    return (
        // Список мессенджеров
        <ol className={styles.main}>
            {addressForMessenger.map((el) => {
                return <li className={styles.item} key={el.name}>
                    {/* Ссылка на мессенджер с иконкой */}
                    <Link href={el.href} className={styles.link}>
                        <Image
                            src={el.src}
                            fill={true}
                            alt={el.name}
                            className={styles.img}
                        />
                    </Link>
                </li>
            })}
        </ol>
    );
};
export default Messenger
