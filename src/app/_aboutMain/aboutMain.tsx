import React from 'react';
import styles from './aboutMian.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import {ABOUT} from "@/const/routes";
import {Balls2} from "@/components/balls";

export const AboutMain = ({data}: any) => {
    return (
        <section className={styles.about}>
            <div className={styles.container}>
                <div className={styles.titleBox}>
                    <div className={styles.subTitle}>
                        <p>О НАС</p>
                    </div>
                    <div className={styles.title}>
                        <Htag tag={'h3'}>{data.title}</Htag>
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
                            {/*<p>{data.text_1}<br/><br/>{data.text_1}</p>*/}
                            <div dangerouslySetInnerHTML={{ __html: data.text }}/>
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

