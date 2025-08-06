import React from 'react';
import styles from './messenger.module.sass'
import {addressForMessenger} from "@/data/address";
import Image from "next/image";
import Link from "next/link";

const Messenger = () => {
    return (
        <ol className={styles.main}>
            {addressForMessenger.map((el) => {
                return <li className={styles.item} key={el.name}>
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
