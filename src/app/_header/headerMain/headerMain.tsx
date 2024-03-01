import * as React from 'react';
import styles from './headerMain.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {Logo} from "@/app/_header/logo";
import {Menu} from "@/app/_header/menu";

export const HeaderMain = () => {

    const search = <Image
        src="/icons/sarchIcon.svg"
        width={24}
        height={24}
        alt="searchIcon"
    />

    return (
        <div className={styles.headerMain}>
            <div className={styles.container}>
                <Logo/>
                <Menu/>
                <div className={styles.buttons}>
                    {search}
                    <ButtonComponent apperance={'primary'}><Htag tag={'p'}>Заказать звонок</Htag></ButtonComponent>
                </div>
            </div>
        </div>
    );
};

