import React from 'react';
import styles from './topImageMonitoring.module.sass'
import Image from "next/image";

export const TopImageMonitoring = () => {
    return (
        <div className={styles.topImage}>
            <div className={styles.largeImg}>
                <Image
                    src={'/services/monitoring/topImageMonitoring.svg'}
                    fill={true}
                    alt="about"
                    className={styles.imgLarge}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg1}>
                <Image
                    src={'/services/parsing/topSmallImg.svg'}
                    fill={true}
                    alt="about"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg2}>
                <Image
                    src={'/services/monitoring/DoubleGraph.svg'}
                    fill={true}
                    alt="about"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
        </div>
    );
};

