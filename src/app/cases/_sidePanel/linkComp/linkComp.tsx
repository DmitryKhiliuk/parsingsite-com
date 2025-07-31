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

    return (
        <div className={pathname===href ? styles.link : ''}>
            {/*<Link href={{pathname: href, query: {per_page: '9'}}}>{name}</Link>*/}
            <Link href={{pathname: href}}>{name}</Link>
        </div>
    );
};

