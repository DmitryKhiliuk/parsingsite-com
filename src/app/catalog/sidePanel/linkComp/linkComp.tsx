'use client'
import React from 'react';
import Link from "next/link";
import styles from './linkComp.module.sass'
import { usePathname } from 'next/navigation';

interface LinkCompPropsType {
    href: string
    name: string
}

export const LinkComp = ({href, name}:LinkCompPropsType) => {

    const pathname = usePathname()

    console.log(pathname)
    console.log(href)

    return (
        <div className={pathname===href ? styles.link : ''}>
            <Link href={href}>{name}</Link>
        </div>
    );
};

