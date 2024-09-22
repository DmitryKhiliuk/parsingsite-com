import React from 'react';
import styles from './serviceCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";

interface ServiceCardPropsType {
    name: string
    number: string
    img: string
}

export const ServiceCard = ({name, number, img}:ServiceCardPropsType) => {

    return (
        <div  className={styles.card}>
            <div className={styles.number}>
                <p>{number}</p>
            </div>
            <Image
                src={img}
                layout={'fill'}
                objectFit={'cover'}
                alt={`${img}`}
                className={styles.img}
            />
            <div className={styles.name}>
                <Htag tag={'h3accord'}>{name}</Htag>
            </div>
        </div>
    );
};

