// Компонент Dial: кнопка быстрого набора с анимацией и переходами к мессенджерам
'use client'
import React from 'react';
import styles from './dial.module.sass'

import {SpeedDial} from "primereact/speeddial";
import {MenuItem} from "primereact/menuitem";
import Image from "next/image";
import {addressForMessenger} from "@/data/address";

// Иконка для открытия SpeedDial
const iconShow = <Image
        src={'/icons/dialIcon.svg'}
        width={24}
        height={24}
        alt={'show'}
        className={styles.img}
        priority={true}
    />

// Иконка для закрытия SpeedDial
const iconClose = <Image
    src={'/icons/closeWhite.svg'}
    width={24}
    height={24}
    alt={'close'}
    className={styles.img}
    priority={true}
/>

const Dial = () => {
    // Формируем список пунктов для SpeedDial из адресов мессенджеров
    const items:MenuItem[] = []
    addressForMessenger.reverse().forEach((el) => {
        items.push({
            label: el.name,
            icon: <Image
                src={el.src}
                width={24}
                height={24}
                alt={el.name}
                className={styles.img}
                priority={true}
            />, // Иконка мессенджера
            command: () => {
                window.location.href = el.href // Переход по ссылке
            }
        })
    })

    // Пример дополнительных пунктов (не используется)
    const items1: MenuItem[] = [
        {
            label: 'Add',
            icon: 'pi pi-pencil',

        },
        {
            label: 'Update',
            icon: 'pi pi-refresh',

        },
        {
            label: 'Delete',
            icon: 'pi pi-trash',

        },
        {
            label: 'Upload',
            icon: 'pi pi-upload',

        },
        {
            label: 'React Website',
            icon: <Image
                src={'/messIcons/insta.svg'}
                width={24}
                height={24}
                alt={'inst'}
                className={styles.img}
            />,
            command: () => {
                window.location.href = 'https://www.instagram.com/parsingsite.ru/';
            }
        }
    ];

    return (
        <div style={{cursor: 'none'}}>
            {/* SpeedDial с анимацией и переходами */}
            <SpeedDial model={items}
                       direction="up"
                       buttonClassName={styles.button}
                       showIcon={iconShow}
                       hideIcon={iconClose}
                       buttonStyle={{background: 'sec'}}
                       style={{right: -56, bottom: -56, display: 'flex'}}
                       rotateAnimation={true}/>
            {/* Анимация пульсации вокруг кнопки */}
            <div className={styles.pulse} style={{animationDelay: '-3s'}}></div>
            <div className={styles.pulse} style={{animationDelay: '-2s'}}></div>
            <div className={styles.pulse} style={{animationDelay: '-1s'}}></div>
            <div className={styles.pulse} style={{animationDelay: '0s'}}></div>
        </div>
    );
};

export default Dial