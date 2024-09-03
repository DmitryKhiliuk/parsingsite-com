'use client'
import React, {useState} from 'react';
import styles from './dynamicBlock.module.sass'
import 'animate.css';
import cn from "classnames";
import {Htag} from "@/components/Htag";

export const DynamicBlock = () => {


    const [timer, setTimer] = useState(1)
    setTimeout(() => {
        if (timer < 6) {
            setTimer(timer + 1)
        }
        if (timer === 6) {
            setTimer(1)
        }
    }, 3000)

    return (
        <div className={styles.main}>
            {timer===1&&<div className={'animate__animated animate__bounceInLeft '}><Htag tag={'h6'}>Собирайте данные с маркетплейсов</Htag></div>}
            {timer===2&&<div className={'animate__animated animate__bounceOutRight animate__delay-2s animate__slow'}><Htag tag={'h6'}>Собирайте данные с маркетплейсов</Htag></div>}
            {timer===3&&<div className={'animate__animated animate__bounceInLeft'}>Сделайте цены привлекательней, чем у конкурентов</div>}
            {timer===4&&<div className={'animate__animated animate__bounceOutRight animate__delay-2s animate__slow'}>Сделайте цены привлекательней, чем у конкурентов</div>}
            {timer===5&&<div className={'animate__animated animate__bounceInLeft'}>Увеличьте количество своих поставщиков</div>}
            {timer===6&&<div className={'animate__animated animate__bounceOutRight animate__delay-2s animate__slow'}>Увеличьте количество своих поставщиков</div>}
            {timer===7&&<div className={'animate__animated animate__bounceInLeft'}>Улучшите свой ассортимент</div>}
            {timer===8&&<div className={'animate__animated animate__bounceOutRight animate__delay-2s animate__slow'}>Улучшите свой ассортимент</div>}
        </div>
    );
};

