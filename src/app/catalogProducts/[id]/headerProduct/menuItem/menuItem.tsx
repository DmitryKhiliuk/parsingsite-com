'use client'
import React from 'react';
import styles from './menuItem.module.sass'
import Link from "next/link";
import {Htag} from "@/components/Htag";
import {usePathname} from "next/navigation";
import cn from "classnames";

interface MenuItemPropsType {
    href: string
    name: string
    page: string
    count?: number
}

export const MenuItem = ({href, name, page}:MenuItemPropsType) => {

    const pathname = usePathname()

    return (
        <div className={cn(styles.menuItem, pathname.includes(page) && styles.active)}>
            <Link href={href}><Htag tag={'link'}>{name}</Htag></Link>
        </div>
    );
};

