import React from 'react';
import styles from './card.module.sass'
import Image from "next/image";

interface CardPropsType {
    img: string
}

export const Card = ({img}: CardPropsType) => {
    return (
        <div className={styles.main}>
            <Image
                src={img}
                fill={true}
                //width={450}
                //height={450}
                objectFit={'contain'}
                alt="srvice1"
                className={styles.img}
                quality={100}
            />
        </div>
    );
};

