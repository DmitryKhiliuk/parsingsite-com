import React, {ReactElement} from 'react';
import styles from './topImageParsing.module.sass'
import Image from "next/image";

interface TopImageParsingPropsType {
    data: {
        page: string
        title: string
        text: string
        image: string
        small_image: string
    }
}

export const TopImageParsing = ({data}: TopImageParsingPropsType) => {
    return (
        <div className={styles.topImage}>
            <div className={styles.largeImg}>
                <Image
                    src={data.image}
                    fill={true}
                    alt="about"
                    className={styles.imgLarge}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg}>
                <Image
                    src={data.small_image}
                    fill={true}
                    alt="about"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
        </div>
    );
};

