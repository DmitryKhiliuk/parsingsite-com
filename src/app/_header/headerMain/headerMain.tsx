'use client'
import * as React from 'react';
import styles from './headerMain.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {Logo} from "@/app/_header/logo";
import {Menu} from "@/app/_header/menu";
import {useState} from "react";
import {InputSearch} from "@/app/_header/inputSearch/inputSearch";
import cn from "classnames";
import {MobileMenu} from "@/app/_header/menu/mobileMenu";
import Link from "next/link";
import {MAIN} from "@/const/routes";

export const HeaderMain = () => {

    const [searchComp, setSearchComp] = useState(false)

    const search = <Image
        src="/icons/sarchIcon.svg"
        width={24}
        height={24}
        alt="searchIcon"
    />

    const onClickHandler = () => {
        setSearchComp(true)
    }

    const onClose = () => {
        setSearchComp(false)
    }

    return (
        <div className={styles.headerMain}>
            <div className={styles.container}>
                <Link href={MAIN}><Logo/></Link>
                <div className={styles.navigate}>
                    {searchComp ?
                        <div className={styles.input}><InputSearch onClose={onClose}/></div> :
                        <div className={styles.menu}><Menu/></div>
                    }
                </div>
                <div className={styles.buttons}>
                    <div onClick={onClickHandler} className={cn(styles.icon, searchComp && styles.active)}>{search}</div>
                    <ButtonComponent apperance={'primary'}><Htag tag={'link'}>Заказать звонок</Htag></ButtonComponent>
                </div>
                <div className={styles.mobileMenu}><MobileMenu/></div>
            </div>
        </div>
    );
};

