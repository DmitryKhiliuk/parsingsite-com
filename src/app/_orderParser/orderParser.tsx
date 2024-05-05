import React from 'react';
import styles from './orderParser.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import Phone from '../../../public/icons/phoneIcon.svg'
import {CONTACTS} from "@/const/routes";

export const OrderParser = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.mainBlock}>
                    <div className={styles.title}>
                        <Htag tag={'h2'}>Заказать парсер сайтов</Htag>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.description}>
                            <div className={styles.text}>
                                <p>У нас можно заказать</p>
                                <div className={styles.list}>
                                    <div className={styles.item}>
                                        <div className={styles.point}></div>
                                        <p>Парсер сайтов любой сложности</p>
                                    </div>
                                    <div className={styles.item}>
                                        <div className={styles.point}></div>
                                        <p>Парсер товаров с сайта любой сложности</p>
                                    </div>
                                    <div className={styles.item}>
                                        <div className={styles.point}></div>
                                        <p>Парсер данных и информации с сайта любой сложности</p>
                                    </div>
                                </div>
                                <p>Дополнительно выполняем анализ и преобразование данных, с целью их структурированного представления в Excel, CSV и JSON. Мы можем разработать программу парсер для любых сайтов <span>для сравнения цен конкурентов</span>.</p>
                                <div className={styles.attentionBlock}>
                                    <Image
                                        src={'/icons/dangerTriangle.svg'}
                                        width={24}
                                        height={24}
                                        alt="danger"
                                        quality={100}
                                    />
                                    <p>У нас самые выгодные цены на парсеры сайтов в Москве и всей России</p>
                                </div>
                                <p>Купить у нас парсер сайтов онлайн в интернете можно через форму обратной связи или по телефону:</p>
                            </div>
                            <div className={styles.buttons}>
                                <Link href={'tel:+7(989)190-27-19'} className={styles.button}>
                                    <ButtonComponent apperance={'primary'} size={'large'} type={'button'}>
                                        <div className={styles.buttonBox}>
                                            <Phone className={styles.icon}/>
                                            <Htag
                                                tag={'link'}>+7(989)190-27-19
                                            </Htag>
                                        </div>
                                    </ButtonComponent>
                                </Link>
                                <Link href={CONTACTS} className={styles.link}><Htag tag={'link'}>Написать нам</Htag></Link>
                            </div>

                        </div>
                        <div className={styles.picture}>
                            <Image
                                src={'/elements/orderPars.svg'}
                                className={styles.img}
                                fill={true}
                                //width={534}
                                //height={356}
                                objectFit={'cover'}
                                alt="order"
                                quality={100}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

