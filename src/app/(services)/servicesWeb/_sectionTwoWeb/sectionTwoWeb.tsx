import React from 'react';
import styles from './sectionTwoWeb.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";

interface SectionTwoWebPropsType {
    data: {
        title: string,
        subtitle: string
        text: string
    }
}

export const SectionTwoWeb = ({data}: SectionTwoWebPropsType) => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                        <div className={styles.subtitle}><Htag tag={'h7'}>{data.subtitle}</Htag></div>
                        <div className={styles.text}>{data.text}</div>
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

