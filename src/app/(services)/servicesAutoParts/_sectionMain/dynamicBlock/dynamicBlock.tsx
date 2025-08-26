'use client'
import React, {useState} from 'react';
import styles from './dynamicBlock.module.sass'
import 'animate.css';
import cn from "classnames";
import {Htag} from "@/components/Htag";

// Тип пропсов для компонента динамического блока
interface DynamicBlockInterface {
    data: any
}

export const DynamicBlock = ({data}: DynamicBlockInterface) => {
    // Массив для хранения слайдов (каждый элемент дублируется)
    const dataSlide: any = []

    // Дублируем каждый элемент для анимации
    Object.values(data).forEach((el: any) => dataSlide.push(el, el))

    // Состояние таймера для переключения слайдов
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
        // Основной контейнер динамического блока
        <div className={styles.main}>
            {/* Перебор и отображение слайдов с анимацией */}
            {dataSlide.map((el, index) => {
               // Отображение слайда с анимацией слева
               if (timer === index + 1 && (index + 1)%2 !== 0) {
                   return <div key={index} className={cn('animate__animated animate__bounceInLeft', styles.item)}><Htag tag={'h6'}>{el}</Htag></div>
               }
               // Отображение слайда с анимацией справа
               if (timer === index + 1 && (index + 1)%2 === 0) {
                   return <div key={index} className={cn('animate__animated animate__bounceOutRight animate__delay-2s animate__slow', styles.item)}><Htag tag={'h6'}>{el}</Htag></div>
               }
            })}
        </div>
    );
};
