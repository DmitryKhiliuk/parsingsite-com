import React from 'react';
import styles from './numbers.module.sass'
import {RunningLine} from "@/app/_numbers/runningLine";
import {Htag} from "@/components/Htag";
import {BackgroundBlock} from "@/components/backgroundBlock";

export const Numbers = () => {


    return (
        <section className={styles.main}>
            <div className={styles.block}></div>
            <RunningLine/>
            <div className={styles.numbers}>
                <div className={styles.item}>

                    <div className={styles.line}></div>
                    <div className={styles.text}><p>лет предоставляем парсинг-услуги</p></div>
                    <div className={styles.value}><span><Htag tag={'h2'}>+</Htag></span><Htag tag={'h2'}>5</Htag></div>
                    {/*<div style={{width: '100%', height: '100%'}}>
                        <BackgroundBlock/>
                    </div>*/}
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>реализованных проектов</p></div>
                    <div className={styles.value}><span><Htag tag={'h2'}>+</Htag></span><Htag tag={'h2'}>80</Htag></div>
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>клиентов приходят по рекомендации</p></div>
                    <div className={styles.value}><Htag tag={'h2'}>82</Htag><span><Htag tag={'h2'}>%</Htag></span></div>
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>специалистов своего дела</p></div>
                    <div className={styles.value}><span><Htag tag={'h2'}>+</Htag></span><Htag tag={'h2'}>10</Htag></div>
                </div>

            </div>
        </section>
    );
};

