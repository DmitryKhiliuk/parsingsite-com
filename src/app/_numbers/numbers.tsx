import React from 'react';
import styles from './numbers.module.sass'
import {RunningLine} from "@/app/_numbers/runningLine";
import {Htag} from "@/components/Htag";
import {Balls2} from "@/components/balls";

interface NumbersPropsType {
    version: 'white' | 'black',
    data: any
}

export const Numbers = ({version,data}: NumbersPropsType) => {


    return (
        <section className={styles.main} id={'numbers'}>
            <RunningLine version={version}/>
            <div className={styles.numbers}>
                <div className={styles.item}>

                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_1.desc}</p></div>
                    <div className={styles.value}><span><Htag tag={'h2'}>+</Htag></span><Htag
                        tag={'h2'}>{data.item_1.number}</Htag></div>
                    {/*<div style={{width: '100%', height: '100%'}}>
                        <BackgroundBlock/>
                    </div>*/}
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_2.desc}</p></div>
                    <div className={styles.value}><span><Htag tag={'h2'}>+</Htag></span><Htag
                        tag={'h2'}>{data.item_2.number}</Htag></div>
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_3.desc}</p></div>
                    <div className={styles.value}><Htag tag={'h2'}>{data.item_3.number}</Htag><span><Htag
                        tag={'h2'}>%</Htag></span></div>
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_4.desc}</p></div>
                    <div className={styles.value}><span><Htag tag={'h2'}>+</Htag></span><Htag
                        tag={'h2'}>{data.item_4.number}</Htag></div>
                </div>

            </div>
        </section>
    );
};

