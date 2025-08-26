import React from 'react';
import styles from './topImageMonitoring.module.sass'
import Image from "next/image";

interface TopImageMonitoringPropsType {
    data: {
        page: string
        title: string
        text: string
        image: string
        small_image: string
        small_image_2: string
    }
}

// Компонент TopImageMonitoring отвечает за вывод блока с изображениями для секции мониторинга цен
export const TopImageMonitoring = ({data}: TopImageMonitoringPropsType) => {
    return (
        // Основной контейнер блока изображений
        <div className={styles.topImage}>
            <div className={styles.largeImg}>
                {/* Основное (большое) изображение */}
                <Image
                    src={data.image}
                    fill={true}
                    alt="about"
                    className={styles.imgLarge}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg1}>
                {/* Первое дополнительное (малое) изображение */}
                <Image
                    src={data.small_image}
                    fill={true}
                    alt="about"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
            <div className={styles.smallImg2}>
                {/* Второе дополнительное (малое) изображение */}
                <Image
                    src={data.small_image_2}
                    fill={true}
                    alt="about"
                    className={styles.imgSmall}
                    quality={100}
                />
            </div>
        </div>
    );
};
