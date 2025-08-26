import React from 'react';
import styles from './secondSection.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";
import {CATALOG} from "@/const/routes";

// Тип пропсов для компонента секции
interface SecondSectionInterface {
    data: any
}

export const SecondSection = ({data}:SecondSectionInterface) => {
    // Формируем HTML-описание секции с использованием dangerouslySetInnerHTML
    const htmlDesc = <div dangerouslySetInnerHTML={{ __html: data.text}}/>

    return (
        // Основная секция с описанием и изображением
        <section className={styles.container}>
            <div className={styles.secondContent}>
                {/* Левая часть: текст, заголовок, подзаголовок, описание, кнопка */}
                <div className={styles.leftContent}>
                    <div className={styles.secondText}>
                        {/* Заголовок секции */}
                        <div className={styles.secondTitle}>
                            <Htag tag={'h1'}>{data.title}</Htag>
                        </div>
                        {/* Подзаголовок секции */}
                        <div className={styles.secondSubTitle}>
                            <Htag tag={'h7'}>{data.subtitle}</Htag>
                        </div>
                        {/* Описание секции (HTML) */}
                        <div className={styles.secondDesc}>{htmlDesc}</div>
                    </div>
                    {/* Кнопка перехода к примерам работ */}
                    <Link href={`${CATALOG}`} className={styles.secondButton}>
                        <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}>
                            <Htag tag={'link'}>Смотреть примеры работ</Htag>
                        </ButtonComponent>
                    </Link>
                </div>
                {/* Правая часть: изображение секции */}
                <div className={styles.secondImage}>
                    <div className={styles.largeImg}>
                        <Image
                            src={data.image}
                            fill={true}
                            alt="about"
                            className={styles.imgLarge}
                            quality={100}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
