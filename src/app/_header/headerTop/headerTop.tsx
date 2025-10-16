'use client'
import * as  React from 'react';
import styles from './headerTop.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Phone from '../../../../public/icons/phoneIcon.svg'
import Drop from '../../../../public/icons/dropWhiteIcon.svg'
import Mail from '../../../../public/icons/mailIcon.svg'
import Point from '../../../../public/icons/mapPointIcon.svg'
import cn from "classnames";
import {useState} from "react";
import Link from "next/link";
import { Button } from "primereact/button";
import {signIn} from "next-auth/react";

export const HeaderTop = () => {
    // Состояние для отображения выпадающего меню с дополнительным телефоном
    const [openServices, setOpenServices] = useState<boolean | null>(null)
    // Обработчик клика по иконке Drop: открывает/закрывает меню
    const onClickHandler = () => {
        setOpenServices(!openServices)
    }

    // Авторизация через Keycloak
    const onLoginClick = () => {
        try {
            const callbackUrl = `${window.location.origin}${window.location.pathname}`
            // Перенаправляем на стандартный роут NextAuth с провайдером keycloak
            void signIn('keycloak', { callbackUrl })
        } catch (e) {
            // запасной вариант прямой ссылкой, если что-то пойдёт не так
            const fallback = `/api/auth/signin/keycloak?callbackUrl=${encodeURIComponent(window.location.origin + window.location.pathname)}`
            window.location.href = fallback
        }
    }

    return (
        // Основной контейнер верхнего хедера
        <div className={styles.headerTop}>

            <div className={styles.container}>
                <div style={{position: 'absolute', left: 25, cursor: "pointer"}} onClick={onLoginClick}>Войти</div>
                {/* Блок с email */}
                <div className={cn(styles.topItem, styles.oneItem)}>
                    <Mail className={styles.img}/>
                    <div className={styles.text}><Link href={"mailto:info@parsingsite.ru"}><Htag tag={'link'}>info@parsingsite.ru</Htag></Link></div>
                </div>
                {/* Блок с телефоном РФ */}
                <div className={styles.topItem} id={'headTopItemTwo'}>
                    <Phone className={styles.img}/>
                    <div className={styles.text}><Htag tag={'link'}><Link href={'tel:+7(989) 190-27-19'}>+7(989) 190-27-19</Link></Htag></div>
                </div>
                {/* Иконка Drop для открытия меню с телефоном BY */}
                <Drop className={styles.imgDrop} onClick={onClickHandler}/>
                {/* Блок с адресом */}
                <div className={cn(styles.topItem, styles.threeItem)} id={'headTopItemThree'}>
                    <Point className={styles.img}/>
                    <div className={styles.text}><Link href={'https://yandex.by/maps/-/CCUVB6FFhC'}><Htag tag={'link'}>Россия, г. Москва, Ленинский пр-кт д 64/2 -
                        146</Htag></Link></div>
                </div>
                {/* Выпадающий элемент с телефоном BY */}
                <div className={cn(styles.dropElement, {
                    [styles.activeMenu]: openServices === true,
                    [styles.disableMenu]: openServices === false
                })}>
                    <Link className={styles.dropLink} href={'tel:+375 (29) 377-88-53'}><Htag tag={'link'}>+375 (29) 377-88-53</Htag></Link>
                </div>
            </div>
        </div>
    );
};
