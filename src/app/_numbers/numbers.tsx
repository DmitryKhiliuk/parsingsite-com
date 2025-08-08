import React from 'react';
import styles from './numbers.module.sass'
import {RunningLine} from "@/app/_numbers/runningLine";
import {Htag} from "@/components/Htag";
import {Balls2} from "@/components/balls";

interface NumbersPropsType {
    version: 'white' | 'black',
    data: any
}

const Numbers = ({version,data}: NumbersPropsType) => {


    return (
        <section className={styles.main} id={'numbers'}>
            <RunningLine version={version}/>
            <div className={styles.numbers}>
                <div className={styles.item}>

                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_1.desc}</p></div>
                    <div className={styles.value}><p className={styles.numb}>+</p><p>{data.item_1.number}</p></div>
                    {/*<div style={{width: '100%', height: '100%'}}>
                        <BackgroundBlock/>
                    </div>*/}
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_2.desc}</p></div>
                    <div className={styles.value}><p className={styles.numb}>+</p><p>{data.item_2.number}</p></div>
                </div>
                <div className={styles.item}>
                    <div className={styles.line}></div>
                    <div className={styles.text}><p>{data.item_3.desc}</p></div>
                    <div className={styles.value}><p className={styles.numb}>+</p><p>{data.item_3.number}</p></div>
                </div>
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
