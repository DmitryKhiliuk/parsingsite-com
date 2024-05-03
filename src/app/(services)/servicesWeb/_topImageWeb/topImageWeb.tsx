import React from 'react';
import styles from './topImageWeb.module.sass'
import Image from "next/image";

export const TopImageWeb = () => {
    return (
        <div className={styles.topImage}>
            <div className={styles.largeImg}>
                <Image
                    src={'/services/web/topImageWeb.svg'}
                    fill={true}
                    alt="web"
                    className={styles.imgLarge}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg}>
                <Image
                    src={'/services/web/smallImageWeb.jpeg'}
                    fill={true}
                    alt="web"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
        </div>
    );
};

