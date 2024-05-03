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
                <Htag tag={'h5'}>{number}</Htag>
            </div>
            <Image
                src={`/png/${img}`}
                layout={'fill'}
                objectFit={'cover'}
                alt="srvice1"
                className={styles.img}
            />
            <div className={styles.name}>
                <Htag tag={'h6'}>{name}</Htag>
            </div>
        </div>
    );
};

