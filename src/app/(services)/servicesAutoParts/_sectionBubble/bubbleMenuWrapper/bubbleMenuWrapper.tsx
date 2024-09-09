'use client'
import React, {useState} from 'react';
import {BubbleMenu} from "@/app/(services)/servicesAutoParts/_sectionBubble/bubbleMenuWrapper/bubbleMenu";
import styles from './bubbleMenuWrapper.module.sass'
import {Htag} from "@/components/Htag";

interface BubbleMenuWrapperType {
    data: any
}

export const BubbleMenuWrapper = ({data}: BubbleMenuWrapperType) => {

    const [item, setItem] = useState(0)
    const handler = (item: number) => {
        setItem(item)
    }

    /*const data = [
        {title: 'title1', text: 'У нас можно заказать услуги парсера сайтов любой сложности. Парсинг помогает быстро собрать, обработать и проанализировать большие объёмы информации на различных сайтах. Дополнительно выполняют анализ и преобразование данных с целью их структурированного представления в Excel, CSV и JSON. Мы можем разработать программу парсер для любых сайтов для сравнения цен конкурентов и других необходимых задач.'},
        {title: 'title2', text: 'fdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdf fdsfsdffdsfsdffdsfsdf fdsfsdffdsfsdf vfdsfsdffdsfsdffdsfsdfv'},
        {title: 'title3', text: 'fdsfsdffdsfsdffdsfsdffdsfsdffdsf fdsfsdffdsfsdffdsfsdf fdsfsdffdsfsdf vfdsfsdffdsfsdffdsfsdfv'},
        {title: 'title4', text: 'fdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfs dffdsfsdf fdsfsdffdsfsdf vfdsfsdffdsfsdffdsfsdfv'},
        {title: 'title5', text: 'fdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdf fdsfsdffdsfsdffdsfsdf fdsfsdffdsfsdf vfdsfsdffdsfsdffdsfsdfv'},
        {title: 'title6', text: 'fdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsfsdffdsf fdsfsdffdsfsdf fdsfsdffdsfsdf vfdsfsdffdsfsdffdsfsdfv'},
    ]*/

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.menu}>
                    <BubbleMenu item={item} callBack={handler}/>
                </div>
                <div className={styles.content}>
                    <div className={styles.title}><Htag tag={'h3'}>{data[item].title}</Htag></div>
                    <div className={styles.text}>{data[item].text}</div>
                </div>
            </div>
        </div>
    );
};

