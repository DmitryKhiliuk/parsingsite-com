import React from 'react';
import styles from './secondSection.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";
import {CATALOG} from "@/const/routes";

export const SecondSection = () => {
    return (
        <section className={styles.container}>
            <div className={styles.secondContent}>
                <div className={styles.leftContent}>
                    <div className={styles.secondText}>
                        <div className={styles.secondTitle}>
                            <Htag tag={'h1'}>Что такое парсинг?</Htag>
                        </div>
                        <div className={styles.secondSubTitle}>
                            <Htag tag={'h7'}>Парсинг — это процесс автоматического сбора и структурирования данных.</Htag>
                        </div>
                        <div className={styles.secondDesc}>
                            Парсинг — процесс, прикотором специальные программы (парсеры) автоматически собирают и организуютданные с различных сайтов по заданным критериям. Это позволяет быстро получитьнужную информацию без необходимости вручную просматривать множество ресурсов.Например, если вам нужно собрать контакты потенциальных партнеров, парсер можетавтоматически найти и сохранить эти данные в таблицу, значительно сокращаявремя на выполнение этой задачи.
                        </div>
                    </div>
                    <Link href={`${CATALOG}/categories/all?per_page=9`} className={styles.secondButton}>
                        <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}>
                            <Htag tag={'link'}>Смотреть примеры работ</Htag>
                        </ButtonComponent>
                    </Link>
                </div>
                <div className={styles.secondImage}>
                    <div className={styles.largeImg}>
                        <Image
                            src={'/services/parsing/secondImg.jpeg'}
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

