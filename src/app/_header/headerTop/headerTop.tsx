'use client'
import * as  React from 'react';
import styles from './headerTop.module.sass'
import {Htag} from "@/components/Htag";
import Phone from '../../../../public/icons/phoneIcon.svg'
import Drop from '../../../../public/icons/dropWhiteIcon.svg'
import Mail from '../../../../public/icons/mailIcon.svg'
import Point from '../../../../public/icons/mapPointIcon.svg'
import cn from "classnames";
import {useRef, useState} from "react";
import Link from "next/link";
import {signIn, useSession} from "next-auth/react";
import { UseClickOutside } from '@/utils/useClickOutside';

export const HeaderTop = () => {
    const { data: session, status } = useSession()
    console.log('data', session)
    // Состояние для отображения выпадающего меню с дополнительным телефоном
    const [openServices, setOpenServices] = useState<boolean | null>(null)
    // Меню пользователя
    const [openUserMenu, setOpenUserMenu] = useState<boolean>(false)
    const userMenuRef = useRef<HTMLDivElement | null>(null)
    UseClickOutside(userMenuRef, () => setOpenUserMenu(false))

    // Обработчик клика по иконке Drop: открывает/закрывает меню
    const onClickHandler = () => {
        setOpenServices(!openServices)
    }

    // Авторизация через Keycloak
    const onLoginClick = () => {
        // После успешной авторизации всегда идём на приватную главную
        void signIn('keycloak', { callbackUrl: '/private/main' })
    }

    const onLogoutClick = () => {
        setOpenUserMenu(false)
        // Редиректим на страницу logout, которая выполнит всю логику
        window.location.href = '/logout'
    }

    const userLabel = session?.user?.name || session?.user?.email || 'Аккаунт'

    return (
        // Основной контейнер верхнего хедера
        <div className={styles.headerTop}>

            <div className={styles.container}>
                {/* Меню пользователя слева, аккуратно спозиционировано */}
                <div ref={userMenuRef} className={cn(styles.userMenu, { [styles['userMenu--open']]: openUserMenu })}>
                    {status === 'authenticated' ? (
                        <>
                            <div className={styles.userMenu__trigger} onClick={() => setOpenUserMenu(v => !v)}>
                                <span>{userLabel}</span>
                                {/* chevron */}
                                <svg className={styles.userMenu__chevron} viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6.7 9.3a1 1 0 0 1 1.4 0L12 13.17l3.9-3.88a1 1 0 1 1 1.4 1.42l-4.6 4.58a1 1 0 0 1-1.4 0L6.7 10.7a1 1 0 0 1 0-1.4Z" />
                                </svg>
                            </div>
                            <div className={styles.userMenu__dropdown}>
                                <Link className={styles.userMenu__item} href={'/private/main'} onClick={() => setOpenUserMenu(false)}>Личный кабинет</Link>
                                <button className={styles.userMenu__item} onClick={onLogoutClick}>Выйти</button>
                            </div>
                        </>
                    ) : (
                        status === 'loading' ? null : (
                            <div className={styles.userMenu__trigger} onClick={onLoginClick}>Войти</div>
                        )
                    )}
                </div>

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
