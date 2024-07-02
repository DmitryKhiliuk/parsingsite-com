import React from 'react';
import styles from './topImageWeb.module.sass'
import Image from "next/image";

interface TopImageWebInterface {
    data: {
        page: string
        title: string
        text: string
        image: string
        small_image: string
    }
}

export const TopImageWeb = ({data}:TopImageWebInterface) => {
    return (
        <div className={styles.topImage}>
            <div className={styles.largeImg}>
                <Image
                    src={data.image}
                    fill={true}
                    alt="web"
                    className={styles.imgLarge}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg}>
                <Image
                    src={data.small_image}
                    fill={true}
                    alt="web"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
        </div>
    );
};

