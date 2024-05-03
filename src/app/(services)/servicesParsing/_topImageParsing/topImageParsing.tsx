import React from 'react';
import styles from './topImageParsing.module.sass'
import Image from "next/image";

export const TopImageParsing = () => {
    return (
        <div className={styles.topImage}>
            <div className={styles.largeImg}>
                <Image
                    src={'/services/parsing/topLargeImg.jpeg'}
                    fill={true}
                    alt="about"
                    className={styles.imgLarge}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg}>
                <Image
                    src={'/services/parsing/topSmallImg.svg'}
                    fill={true}
                    alt="about"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
        </div>
    );
};

