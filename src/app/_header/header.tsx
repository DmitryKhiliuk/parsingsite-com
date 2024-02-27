import * as React from "react";
import styles from './header.module.sass'
import Image from 'next/image'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";



export const Header = () => {
    const separate = <Image
        src="/icons/separLine.svg"
        width={2}
        height={15}
        alt="separIcon"
    />

    const drop = <Image
        src="/icons/dropBlackIcon.svg"
        width={1}
        height={15}
        alt="dropIcon"
    />

    return (
        <header className={styles.header}>
            <div className={styles.headerTop}>
                <div className={styles.container}>
                    <div className={styles.topItem}>
                        <Image
                            src="/icons/mailIcon.svg"
                            width={24}
                            height={24}
                            alt="mapIcon"
                        />
                        <Htag tag={'p'}>info@parsingsite.ru</Htag>
                    </div>
                    <div className={styles.topItem}>
                        <Image
                            src="/icons/phoneIcon.svg"
                            width={24}
                            height={24}
                            alt="phoneIcon"
                        />
                        <Htag tag={'p'}>+7(989) 190-27-19</Htag>
                        <Image
                            src="/icons/dropWhiteIcon.svg"
                            width={24}
                            height={24}
                            alt="dropIcon"
                        />
                    </div>
                    <div className={styles.topItem}>
                        <Image
                            src="/icons/mapPointIcon.svg"
                            width={24}
                            height={24}
                            alt="mailIcon"
                        />
                        <Htag tag={'p'}>Россия, г. Москва, Ленинский пр-кт д 64/2 - 146</Htag>
                    </div>


                </div>
            </div>
            <div className={styles.headerMain}>
                <div className={styles.container}>
                    <div className={styles.logo}>
                        <Image
                            src="/logo.svg"
                            width={82}
                            height={82}
                            alt="logo"
                        />
                    </div>
                    <div className={styles.menu}>
                        <ol className={styles.list}>
                            <li className={styles.item}><Htag tag={'p'}>Главная</Htag><span>{separate}</span></li>
                            <li className={styles.item}><span className={styles.itemDrop}><Htag tag={'p'}>Услуги</Htag><span>{drop}</span></span><span>{separate}</span></li>
                            <li className={styles.item}><Htag tag={'p'}>Цены</Htag><span>{separate}</span></li>
                            <li className={styles.item}><Htag tag={'p'}>Каталог</Htag><span>{separate}</span></li>
                            <li className={styles.item}><Htag tag={'p'}>О нас</Htag><span>{separate}</span></li>
                            <li className={styles.item}><Htag tag={'p'}>Контакты</Htag></li>
                        </ol>
                    </div>
                    <div className={styles.buttons}>
                        <div className={styles.searchButton}>
                            <Image
                                src="/icons/sarchIcon.svg"
                                width={24}
                                height={24}
                                alt="search"
                            />
                        </div>
                        <div className={styles.sellButton}>
                            <ButtonComponent apperance={'primary'}><Htag tag={'p'}>Заказать звонок</Htag></ButtonComponent>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

