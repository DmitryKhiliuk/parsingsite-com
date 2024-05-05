import React from 'react';
import styles from './sectionTwoWeb.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";

export const SectionTwoWeb = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div className={styles.title}><Htag tag={'h2'}>Что такое Web-приложения?</Htag>
                        </div>
                        <div className={styles.subtitle}><Htag tag={'h7'}>Web-приложения — это программы, которые используют веб-браузеры в качестве клиентской части, и позволяют пользователям выполнять различные задачи через Интернет.</Htag></div>
                        <div className={styles.text}>Они могут включать в себя все, начиная от простых страниц с информацией, и заканчивая сложными бизнес-приложениями и социальными сетями.
                        </div>
                        <Link href={'#exampleWeb'} className={styles.button}>
                            <ButtonComponent apperance={'primary'} type={'button'} size={'large'}>
                                <Htag tag={'link'}>Смотреть примеры работ</Htag>
                            </ButtonComponent>
                        </Link>
                    </div>
                    <div className={styles.image}>
                        <Image
                            src={'/services/web/smallImageWeb.jpeg'}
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

