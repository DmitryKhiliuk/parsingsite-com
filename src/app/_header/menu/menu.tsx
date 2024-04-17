'use client'
import * as React from 'react';
import {useRef, useState} from 'react';
import styles from './menu.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {usePathname} from 'next/navigation'
import cn from "classnames";
import Drop from '../../../../public/icons/dropBlackIcon.svg'
import {dropDownLinks, links} from "@/data/menuItems";
import {ABOUT, CATALOG, CONTACTS, MAIN, MOBILE, MONIT, PARS, PRICE, WEB} from "@/const/routes";
import {useClickOutside} from "primereact/hooks";


export const Menu = () => {

    const pathname = usePathname()

    const ref = useRef<HTMLDivElement | null>(null);

    const [openServices, setOpenServices] = useState<boolean | null>(null)

    useClickOutside(ref, () => setOpenServices(false))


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
        if (!openServices) setOpenServices(true)
        if (openServices) setOpenServices(false)
    }

   /* const items = links.map((link, index) => {
        if (link.name === 'Услуги') {
            return <li key={index} className={styles.item}>
                <span className={styles.itemDrop} onClick={onClickHandler}>
                    <Link className={cn(styles.link, openServices === true && styles.active)} href={link.path}><Htag tag={'link'}>Услуги</Htag></Link>
                    <Drop stroke={openServices?'#279400': '#242424'} style={{cursor: 'pointer'}}/>
                </span>
                <span>{separate}</span>
            </li>
        }
        if (index === links.length-1) {
            return <li key={index} className={styles.item} onClick={() => setOpenServices(null)}><Link className={cn(styles.link, pathname === link.path && !openServices && styles.active)} href={link.path}><Htag tag={'link'}>{link.name}</Htag></Link></li>
        }
        return <li key={index} className={styles.item} onClick={() => setOpenServices(null)}><Link className={cn(styles.link,  pathname === link.path && !openServices && styles.active)} href={link.path}><Htag tag={'link'}>{link.name}</Htag></Link><span>{separate}</span></li>
    })*/

    const dropDownItems = dropDownLinks.map((el) => {
        return <li key={el.name} onClick={() => setOpenServices(false)} className={styles.dropItem}><Link className={cn(styles.dropLink,( pathname === el.path && openServices) && styles.dropActive)} href={el.path}><Htag tag={'link'}>{el.name}</Htag></Link></li>
    })
    return (

        <div className={styles.menu} ref={ref}>
            <div className={cn(styles.dropdown, {
                [styles.activeMenu]: openServices === true,
                [styles.disableMenu]: openServices === false
            })}>
                <ol>
                    {dropDownItems}
                </ol>

            </div>
            <ol className={styles.list}>
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === MAIN && !openServices && styles.active)} href={MAIN}>
                        <Htag tag={'link'}>{'Главная'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                <li className={styles.item}>
                    <span className={styles.itemDrop} onClick={onClickHandler}>
                        <Link
                            className={cn(styles.link, (openServices || (pathname === PARS || pathname === MONIT || pathname === MOBILE || pathname === WEB)) && styles.active)}
                            href={'#'}>
                            <Htag tag={'link'}>Услуги</Htag>
                        </Link>
                        <Drop stroke={(openServices || (pathname === PARS || pathname === MONIT || pathname === MOBILE || pathname === WEB)) ? '#279400' : '#242424'} style={{cursor: 'pointer'}}/>
                    </span>
                    <span>{separate}</span>
                </li>
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === PRICE && !openServices && styles.active)}
                          href={PRICE}>
                        <Htag tag={'link'}>{'Цены'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname.includes(CATALOG) && !openServices && styles.active)}
                          href={`${CATALOG}/categories/all?per_page=9`}>
                        <Htag tag={'link'}>{'Каталог'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === ABOUT && !openServices && styles.active)}
                          href={ABOUT}>
                        <Htag tag={'link'}>{'О нас'}</Htag>
                    </Link>
                    <span>{separate}</span>
                </li>
                <li className={styles.item} onClick={() => setOpenServices(null)}>
                    <Link className={cn(styles.link, pathname === CONTACTS  && !openServices && styles.active)}
                          href={CONTACTS}>
                        <Htag tag={'link'}>{'Контакты'}</Htag>
                    </Link>
                </li>
            </ol>
        </div>

    );
};

