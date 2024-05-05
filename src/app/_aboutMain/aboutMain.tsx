import React from 'react';
import styles from './aboutMian.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import {ABOUT} from "@/const/routes";

export const AboutMain = () => {
    return (
        <section className={styles.about}>
            <div className={styles.container}>
                <div className={styles.titleBox}>
                    <div className={styles.subTitle}>
                        <p>О НАС</p>
                    </div>
                    <div className={styles.title}>
                        <Htag tag={'h3'}>Парсим сайты любой сложности!</Htag>
                    </div>
                </div>
                <div className={styles.content}>
                    <div className={styles.photo}>
                        <Image
                            src="/photo/aboutMain.jpg"
                            fill={true}
                            alt="aboutMain"
                            className={styles.img}
                        />
                    </div>
                    <div className={styles.description}>
                        <div className={styles.text}>
                            <p>Мы занимаемся парсингом сайтов уже более пяти лет. Выполняем услуги по сбору, структурированию и форматированию информации, мониторингу сайтов-доноров и автоматизацией ручной работы.<br/><br/>
                                Если вам необходимо спарсить данные с одного или нескольких источников, предоставьте эту задачу профильным программистам. Купите парсинг сайтов на заказ у нас и вы получите качественный сервис за относительно небольшие деньги.</p>
                        </div>
                        <Link href={ABOUT} className={styles.button}>
                            <ButtonComponent type={'button'} size={'large'} apperance={'secondary'}><Htag tag={'link'}>Подробнее о нас</Htag></ButtonComponent>
                        </Link>

                    </div>

                </div>

            </div>
        </section>
    );
};

