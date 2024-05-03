import React from 'react';
import styles from './mainSection.module.sass'
import {Htag} from "@/components/Htag";
import {Slider} from "@/app/_mainSection/slider";

export const MainSection = () => {

    const text: string[] = [
        'Собирайте данные с маркетплейсов',
        'Сделайте цены привлекательней, чем у конкурентов',
        'Увеличьте количество своих поставщиков',
        'Улучшите свой ассортимент'
    ]

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.title}>
                        <Htag tag={'h1title'}>Парсинг сайтов<br/> и мониторинг цен</Htag>
                    </div>

                    <ol className={styles.list}>
                        {text.map((el) => {
                            return <li key={el} className={styles.item}>
                                <div className={styles.point}></div>
                                <p>{el}</p>
                            </li>
                        })}
                    </ol>
                </header>
                <div className={styles.slider}>
                    <Slider/>
                </div>
            </div>
        </section>
    );
};

