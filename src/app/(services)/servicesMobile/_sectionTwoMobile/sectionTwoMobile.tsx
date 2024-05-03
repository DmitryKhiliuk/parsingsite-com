import React from 'react';
import styles from './sectionTwoMobile.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";

export const SectionTwoMobile = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div className={styles.title}><Htag tag={'h2'}>Что такое парсинг мобильных приложений?</Htag></div>
                        <div className={styles.subtitle}><Htag tag={'h7'}>Парсинг мобильных приложений – это процесс извлечения данных из мобильных приложений.</Htag></div>
                        <div className={styles.text}>Это может включать в себя анализ структуры приложения, извлечение иобработку содержащейся в нем информации. Этот процесс может быть использован для различных целей, таких как мониторинг изменений, сбор данных для аналитических исследований, конкурентный анализ, и улучшение пользовательского опыта.</div>
                        <Link href={'#mobileExample'} className={styles.button}>
                            <ButtonComponent apperance={'primary'} type={'button'} size={'large'}>
                                <Htag tag={'link'}>Смотреть примеры работ</Htag>
                            </ButtonComponent>
                        </Link>
                    </div>
                    <div className={styles.image}>
                        <Image
                            src={'/services/parsing/secondImg.jpeg'}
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

