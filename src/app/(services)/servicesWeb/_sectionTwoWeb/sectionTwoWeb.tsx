import React from 'react';
import styles from './sectionTwoWeb.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";

// Тип пропсов для компонента секции
interface SectionTwoWebPropsType {
    data: {
        title: string,
        subtitle: string
        text: string
        image: string
    }
}

export const SectionTwoWeb = ({data}: SectionTwoWebPropsType) => {
    return (
        // Основная секция преимуществ веб-сервисов
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Левая часть: заголовок, подзаголовок, текст, кнопка */}
                    <div className={styles.leftContent}>
                        {/* Заголовок секции */}
                        <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                        {/* Подзаголовок секции */}
                        <div className={styles.subtitle}><Htag tag={'h7'}>{data.subtitle}</Htag></div>
                        {/* Описание/текст секции */}
                        <div className={styles.text}>{data.text}</div>
                        {/* Кнопка для перехода к примерам работ */}
                        <Link href={'#exampleWeb'} className={styles.button}>
                            <ButtonComponent apperance={'primary'} type={'button'} size={'large'}>
                                <Htag tag={'link'}>Смотреть примеры работ</Htag>
                            </ButtonComponent>
                        </Link>
                    </div>
                    {/* Правая часть: изображение секции */}
                    <div className={styles.image}>
                        <Image
                            src={data.image}
                            fill={true}
                            alt="mobile"
                            className={styles.imgLarge}
                            quality={100}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
