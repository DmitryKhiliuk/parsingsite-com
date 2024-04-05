'use client'
import React from 'react';
import Link from "next/link";
import styles from './linkComp.module.sass'
import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {CATALOG} from "@/const/routes";

interface LinkCompPropsType {
    href?: string
    name: string
    id?: string
    type: 'tags' | 'category'
}

export const LinkComp = ({href, name, type, id}:LinkCompPropsType) => {

    const searchParams = useSearchParams()
    const pathname = usePathname()
    const { replace } = useRouter()
    const params = new URLSearchParams(searchParams)

    const onClickHandler = () => {
        //params.set('sideTags', href)
        id && params.set('sideCategories', `category=${id}`)
        replace(`${pathname}?${params.toString()}`)
    }

    console.log(params.toString())

    return (
        <>
            <div className={(params.toString() === `sideCategories=category%3D${id}` || params.toString() === '' && name === 'Все категории') ? styles.link : ''}
                  onClick={onClickHandler} style={{cursor: 'pointer'}}>
                {name}
            </div>

        </>

    );
};

