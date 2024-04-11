import React from 'react';
import styles from './topSection.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import {MAIN, PARS} from "@/const/routes";

const crumbs: CrumbsType[] = [
    {label: 'Главная', url: MAIN},
    {label: 'Парсинг сайтов', url: PARS},
]

export const TopSection = () => {
    return (
        <section className={styles.topSection}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.topContent}>
                    <div className={styles.leftContent}>
                        <div className={styles.topText}>
                            <div className={styles.topTitle}>
                                <Htag tag={'h1'}>Парсинг сайтов</Htag>
                            </div>
                            <div className={styles.topDesc}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure
                                dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt
                                mollit anim id est laborum.
                            </div>
                        </div>
                        <div className={styles.topButton}>
                            <ButtonComponent apperance={'secondary'} type={'submit'} size={'large'}>
                                <Htag tag={'link'}>Оставить заявку</Htag>
                            </ButtonComponent>
                        </div>
                    </div>
                    <div className={styles.topImage}>
                        <div className={styles.largeImg}>
                            <Image
                                src={'/services/parsing/topLargeImg.jpeg'}
                                fill={true}
                                alt="about"
                                className={styles.imgLarge}
                                quality={100}
                            />
                        </div>
                        <div className={styles.smallImg}>
                            <Image
                                src={'/services/parsing/topSmallImg.jpg'}
                                fill={true}
                                alt="about"
                                className={styles.imgSmall}
                                quality={100}
                            />
                        </div>

                    </div>
                </div>
            </div>

        </section>
    );
};

