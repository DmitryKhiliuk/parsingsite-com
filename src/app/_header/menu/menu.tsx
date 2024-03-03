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
import {dropDownLinks, links} from "@/const/menuItems";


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



    const onClickHandler = () => {
        if (!openServices) setOpenServices(true)
        if (openServices) setOpenServices(false)
    }

    const items = links.map((link, index) => {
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
            return <li key={index} className={styles.item} onClick={() => setOpenServices(false)}><Link className={cn(styles.link, pathname === link.path && !openServices && styles.active)} href={link.path}><Htag tag={'link'}>{link.name}</Htag></Link></li>
        }
        return <li key={index} className={styles.item} onClick={() => setOpenServices(false)}><Link className={cn(styles.link, pathname === link.path && !openServices && styles.active)} href={link.path}><Htag tag={'link'}>{link.name}</Htag></Link><span>{separate}</span></li>
    })

    const dropDownItems = dropDownLinks.map((el) => {
        return <li key={el.path} className={styles.dropItem}><Link className={cn(styles.dropLink, pathname === el.path && !openServices && styles.active)} href={el.path}><Htag tag={'link'}>{el.name}</Htag></Link></li>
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

