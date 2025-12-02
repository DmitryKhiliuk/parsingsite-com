'use client'
import * as React from 'react';
import {useEffect, useRef, useState} from 'react';
import styles from './menu.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {usePathname} from 'next/navigation'
import cn from "classnames";
import Drop from '../../../../public/icons/dropBlackIcon.svg'
import Lock from '../../../../public/icons/lock.svg'
import {dropDownLinks, links} from "@/data/menuItems";
import {
    ABOUT, AI, AUTH, BLOG, CASES,
    CATALOG,
    CATEGORY,
    CONTACTS, FINANCE,
    MAIN,
    MOBILE,
    MONIT,
    PARS, PARTS,
    PRICE,
    PRIVATE,
    PROFILE, REGISTRATION, SUPPORT,
    TAG,
    WEB
} from "@/const/routes";
import {useClickOutside} from "primereact/hooks";
import {getCookie} from "cookies-next";


export const Menu = () => {

    const pathname = usePathname()

    const ref = useRef<HTMLDivElement | null>(null);

    const [openServices, setOpenServices] = useState<boolean | null>(null)

    useClickOutside(ref, () => setOpenServices(false))

    const token = getCookie('pstoken')

    const [visibleLock, setVisibleLock] = useState(false)

    useEffect(() => {
        setVisibleLock(!!token)
    },[token])




    const separate = <Image
        src="/icons/separLine.svg"
        width={2}
        height={15}
        alt="separIcon"
    />

    const drop = <Image
        src="/icons/dropBlackIcon.svg"
        width={24}
        height={24}
        alt="dropIcon"
    />



    const onClickHandler = () => {
        setOpenServices(!openServices)
    }

    // dropDownItems — массив элементов выпадающего меню "Услуги"
    const dropDownItems = dropDownLinks.map((el) => {
        return <li key={el.name} onClick={() => setOpenServices(false)} className={styles.dropItem}><Link className={cn(styles.dropLink,( pathname === el.path && openServices) && styles.dropActive)} href={el.path}><Htag tag={'link'}>{el.name}</Htag></Link></li>
    })

    // renderLock — иконка замка, если есть токен
    const renderLock = token&&<Lock stroke={(pathname === AUTH) ? '#279400' : '#242424'} style={{cursor: 'pointer'}}/>

    return (

        // Основной контейнер меню
        <div className={styles.menu} ref={ref}>
            {/* Выпадающее меню "Услуги" */}
            <div className={cn(styles.dropdown, {
                [styles.activeMenu]: openServices === true,
                [styles.disableMenu]: openServices === false
            })}>
                <ol>
                    {dropDownItems}
                </ol>

            </div>
            {/* Основной список пунктов меню */}
            <ol className={styles.list}>
                {/* Пункт "Главная" */}
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === MAIN && !openServices && styles.active)} href={MAIN}>
                        <Htag tag={'link'}>{'Главная'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                {/* Пункт "Услуги" с выпадающим меню */}
                <li className={styles.item}>
                    <span className={styles.itemDrop} onClick={onClickHandler}>
                        <Link
                            className={cn(styles.link, (openServices || (pathname === PARS || pathname === MONIT || pathname === MOBILE || pathname === WEB || pathname === AI || pathname === PARTS)) && styles.active)}
                            href={'#'}>
                            <Htag tag={'link'}>Услуги</Htag>
                        </Link>
                        <Drop
                            stroke={(openServices || (pathname === PARS || pathname === MONIT || pathname === MOBILE || pathname === WEB || pathname === AI || pathname === PARTS)) ? '#279400' : '#242424'}
                            style={{cursor: 'pointer'}}/>
                    </span>
                    <span>{separate}</span>
                </li>
                {/* Пункт "Цены" */}
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === PRICE && !openServices && styles.active)}
                          href={PRICE}>
                        <Htag tag={'link'}>{'Цены'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                {/* Пункт "Портфолио" */}
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link
                        className={cn(styles.link, (pathname.includes(CATALOG) || pathname.includes(CATEGORY) || pathname.includes(TAG)) && !openServices && styles.active)}
                        href={CATALOG}>
                        <Htag tag={'link'}>{'Портфолио'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                {/* Пункт "Кейсы" */}
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname.includes('cases') && !openServices && styles.active)}
                          href={`${CASES}/categories/all`}>
                        <Htag tag={'link'}>{'Кейсы'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                {/* Пункт "О нас" */}
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === ABOUT && !openServices && styles.active)}
                          href={ABOUT}>
                        <Htag tag={'link'}>{'О нас'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                {/* Пункт "Блог" */}
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname.includes('blog') && !openServices && styles.active)}
                          href={`${BLOG}/categories/all`}>
                        <Htag tag={'link'}>{'Блог'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                {/* Пункт "Контакты" */}
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === CONTACTS && !openServices && styles.active)}
                          href={CONTACTS}>
                        <Htag tag={'link'}>{'Контакты'}</Htag>
                    </Link>
                </li>
                {/*<li className={styles.item} onClick={() => setOpenServices(null)}>
                    <span className={styles.itemDrop}>
                        <Link
                            className={cn(styles.link, (pathname === AUTH || pathname === PROFILE || pathname === FINANCE || pathname === SUPPORT || pathname === REGISTRATION) && !openServices && styles.active)}
                            href={PRIVATE}>
                            <Htag tag={'link'}>Клиентам</Htag>
                        </Link>
                        <Lock
                            fill={pathname === AUTH || pathname === REGISTRATION ? '#279400' : '#242424'}
                            style={{opacity: visibleLock ? 0 : 1, cursor: 'pointer', position: 'relative', top: -1}}/>
                    </span>
                </li>*/}
            </ol>
        </div>

    );
};
