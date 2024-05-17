import React from 'react';
import styles from './mainSection.module.sass'
import {Htag} from "@/components/Htag";
import {Slider} from "@/app/_mainSection/slider";

interface MainSectionPropsType {
   data: any;
}

export const MainSection = ({data}: MainSectionPropsType) => {

    console.log(data)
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
                        {Object.values(data.desc).map((el:any) => {
                            return <li key={el} className={styles.item}>
                                <div className={styles.point}></div>
                                <p>{el}</p>
                            </li>
                        })}
                    </ol>
                </header>
                <div className={styles.slider}>
                    <Slider data={data.slider}/>
                </div>
            </div>
        </section>
    );
};

