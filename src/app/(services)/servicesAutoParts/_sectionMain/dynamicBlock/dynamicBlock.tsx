'use client'
import React, {useState} from 'react';
import styles from './dynamicBlock.module.sass'
import 'animate.css';
import cn from "classnames";
import {Htag} from "@/components/Htag";
import classNames from "classnames";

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
            {timer===3&&<div className={cn('animate__animated animate__bounceInLeft', styles.item)}><Htag tag={'h6'}>Сделайте цены привлекательней, чем у конкурентов</Htag></div>}
            {timer===4&&<div className={cn('animate__animated animate__bounceOutRight animate__delay-2s animate__slow', styles.item)}><Htag tag={'h6'}>Сделайте цены привлекательней, чем у конкурентов</Htag></div>}
            {timer===5&&<div className={'animate__animated animate__bounceInLeft'}><Htag tag={'h6'}>Увеличьте количество своих поставщиков</Htag></div>}
            {timer===6&&<div className={'animate__animated animate__bounceOutRight animate__delay-2s animate__slow'}><Htag tag={'h6'}>Увеличьте количество своих поставщиков</Htag></div>}
            {timer===7&&<div className={'animate__animated animate__bounceInLeft'}><Htag tag={'h6'}>Улучшите свой ассортимент</Htag></div>}
            {timer===8&&<div className={'animate__animated animate__bounceOutRight animate__delay-2s animate__slow'}><Htag tag={'h6'}>Улучшите свой ассортимент</Htag></div>}
        </div>
    );
};

