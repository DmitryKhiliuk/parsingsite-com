'use client'
import React from 'react';
import styles from './sideProfileMenu.module.sass';
import Link from "next/link";
import cn from "classnames";
import {FINANCE, MAINPROF, PROFILE, SUPPORT} from "@/const/routes";
import {usePathname} from "next/navigation";
import {Htag} from "@/components/Htag";

const menuItems = [
    {name: 'Главная', href: MAINPROF},
    {name: 'Финансы', href: FINANCE},
    {name: 'Профиль', href: 'https://keycloak.parsingsite.ru/realms/parsingsite/account/'},
    {name: 'Поддержка', href: SUPPORT},
]

export const SideProfileMenu = () => {

    const pathname = usePathname()

    return (
        <div  className={styles.card}>
            <ol className={styles.list}>
                {menuItems.map((el) => {
                    return <li key={el.name} className={styles.item}>
                        <Link className={cn(styles.link, pathname === el.href && styles.active)} href={el.href} target={el.name === 'Профиль' ? '_blank' : '_self'}>
                            <Htag tag={'link'}>{el.name}</Htag>
                        </Link>
                    </li>
                })}
            </ol>
        </div>
    );
};

