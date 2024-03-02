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
                <Logo/>
                {searchComp?<InputSearch onClose={onClose}/>:<Menu/>}
                <div className={styles.buttons}>
                    <div onClick={onClickHandler} className={cn(styles.icon, searchComp && styles.active)}>{search}</div>
                    <ButtonComponent apperance={'primary'}><Htag tag={'p'}>Заказать звонок</Htag></ButtonComponent>
                </div>
            </div>
        </div>
    );
};

