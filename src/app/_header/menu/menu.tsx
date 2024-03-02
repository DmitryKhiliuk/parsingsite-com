'use client'
import * as React from 'react';
import {useState} from 'react';
import styles from './menu.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {usePathname} from 'next/navigation'
import cn from "classnames";
import Drop from '../../../../public/icons/dropBlackIcon.svg'
import {ABOUT, CATALOG, CONTACTS, MAIN, MOBILE, MONIT, PARS, PRICE, WEB} from "@/const/routes";

interface LinksType {
    name: string,
    path: string
}


export const Menu = () => {

    const pathname = usePathname()

    const [openServices, setOpenServices] = useState<boolean | null>(null)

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

    const links: LinksType[] = [
        {name: 'Главная', path: MAIN},
        {name: 'Услуги', path: '#'},
        {name: 'Цены', path: PRICE},
        {name: 'Каталог', path: CATALOG},
        {name: 'О нас', path: ABOUT},
        {name: 'Контакты', path: CONTACTS},
    ]

    const dropDownLinks: LinksType[] = [
        {name: 'Парсинг сайтов', path: PARS},
        {name: 'Мониторинг цен', path: MONIT},
        {name: 'Парсинг мобильных приложений', path: MOBILE},
        {name: 'WEB-приложения', path: WEB},
    ]

    const onClickHandler = () => {
        if (!openServices) setOpenServices(true)
        if (openServices) setOpenServices(false)
    }

    const items = links.map((link, index) => {
        if (link.name === 'Услуги') {
            return <li key={index} className={styles.item}>
                <span className={styles.itemDrop} onClick={onClickHandler}>
                    <Link className={cn(styles.link, openServices === true && styles.active)} href={link.path}><Htag tag={'p'}>Услуги</Htag></Link>
                    <Drop stroke={openServices?'#279400': '#242424'} style={{cursor: 'pointer'}}/>
                </span>
                <span>{separate}</span>
            </li>
        }
        if (index === links.length-1) {
            return <li key={index} className={styles.item} onClick={() => setOpenServices(false)}><Link className={cn(styles.link, pathname === link.path && !openServices && styles.active)} href={link.path}><Htag tag={'p'}>{link.name}</Htag></Link></li>
        }
        return <li key={index} className={styles.item} onClick={() => setOpenServices(false)}><Link className={cn(styles.link, pathname === link.path && !openServices && styles.active)} href={link.path}><Htag tag={'p'}>{link.name}</Htag></Link><span>{separate}</span></li>
    })

    const dropDownItems = dropDownLinks.map((el) => {
        return <li key={el.path} className={styles.dropItem}><Link className={cn(styles.dropLink, pathname === el.path && !openServices && styles.active)} href={el.path}><Htag tag={'p'}>{el.name}</Htag></Link></li>
    })

    console.log(openServices)
    return (

        <div className={styles.menu}>
            <div className={cn(styles.dropdown, {
                [styles.activeMenu]: openServices === true,
                [styles.disableMenu]: openServices === false
            })}>
                <ol>
                    {dropDownItems}
                </ol>

            </div>
            <ol className={styles.list}>
                {items}
            </ol>
        </div>

    );
};

