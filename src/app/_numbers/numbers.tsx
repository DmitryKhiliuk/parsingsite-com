import React from 'react';
import styles from './numbers.module.sass'
import {RunningLine} from "@/app/_numbers/runningLine";
import {Htag} from "@/components/Htag";
import {Balls2} from "@/components/balls";

interface NumbersPropsType {
    version: 'white' | 'black',
    data: any
}

// Компонент Numbers отвечает за вывод блока статистики/цифр на странице
const Numbers = ({version,data}: NumbersPropsType) => {
    // version — цветовая схема (white/black), data — объект с данными для вывода
    return (
        // Основной контейнер секции статистики
        <section className={styles.main} id={'numbers'}>
            {/* Бегущая строка с версией оформления */}
            <RunningLine version={version}/>
            <div className={styles.numbers}>
                {/* Первый блок цифры */}
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_1.desc}</p></div>
                    <div className={styles.value}><p className={styles.numb}>+</p><p>{data.item_1.number}</p></div>
                    {/*<div style={{width: '100%', height: '100%'}}>
                        <BackgroundBlock/>
                    </div>*/}
                </div>
                {/* Второй блок цифры */}
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_2.desc}</p></div>
                    <div className={styles.value}><p className={styles.numb}>+</p><p>{data.item_2.number}</p></div>
                </div>
                {/* Третий блок цифры */}
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_3.desc}</p></div>
                    <div className={styles.value}><p className={styles.numb}>+</p><p>{data.item_3.number}</p></div>
                </div>
                {/* Четвертый блок цифры */}
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_4.desc}</p></div>
                    <div className={styles.value}><p className={styles.numb}>+</p><p>{data.item_4.number}</p></div>
                </div>
            </div>
        </section>
    );
};
export default Numbers;
