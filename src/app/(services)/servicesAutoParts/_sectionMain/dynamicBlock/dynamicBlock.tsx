'use client'
import React, {useState} from 'react';
import styles from './dynamicBlock.module.sass'
import 'animate.css';
import cn from "classnames";
import {Htag} from "@/components/Htag";

interface DynamicBlockInterface {
    data: any
}

export const DynamicBlock = ({data}: DynamicBlockInterface) => {

    const dataSlide: any = []

    Object.values(data).forEach((el: any) => dataSlide.push(el, el))

    const [timer, setTimer] = useState(1)
    setTimeout(() => {
        if (timer < dataSlide.length) {
            setTimer(timer + 1)
        }
        if (timer === dataSlide.length) {
            setTimer(1)
        }
    }, 3000)

    return (
        <div className={styles.main}>

            {dataSlide.map((el, index) => {
               if (timer === index + 1 && (index + 1)%2 !== 0) {
                   return <div key={index} className={cn('animate__animated animate__bounceInLeft', styles.item)}><Htag tag={'h6'}>{el}</Htag></div>
               }
               if (timer === index + 1 && (index + 1)%2 === 0) {
                   return <div key={index} className={cn('animate__animated animate__bounceOutRight animate__delay-2s animate__slow', styles.item)}><Htag tag={'h6'}>{el}</Htag></div>
               }
            })}

        </div>
    );
};

