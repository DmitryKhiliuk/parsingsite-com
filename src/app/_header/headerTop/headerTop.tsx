'use client'
import * as  React from 'react';
import styles from './headerTop.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Phone from '../../../../public/icons/phoneIcon.svg'
import Drop from '../../../../public/icons/dropWhiteIcon.svg'
import Mail from '../../../../public/icons/mailIcon.svg'
import Point from '../../../../public/icons/mapPointIcon.svg'
import cn from "classnames";
import {useState} from "react";

export const HeaderTop = () => {

    const [openServices, setOpenServices] = useState<boolean | null>(null)
    const onClickHandler = () => {
        if (!openServices) setOpenServices(true)
        if (openServices) setOpenServices(false)
    }
    console.log(openServices)
    return (
        <div className={styles.headerTop}>
            <div className={styles.container}>
                <div className={cn(styles.topItem, styles.oneItem)}>
                    <Mail className={styles.img}/>
                    <div className={styles.text}><Htag tag={'link'}>info@parsingsite.ru</Htag></div>
                </div>
                <div className={styles.topItem} id={'headTopItemTwo'}>
                    <Phone className={styles.img}/>
                    <div className={styles.text}><Htag tag={'link'}>+7(989) 190-27-19</Htag></div>
                </div>
                <Drop className={styles.imgDrop} onClick={onClickHandler}/>
                <div className={cn(styles.topItem, styles.threeItem)} id={'headTopItemThree'}>
                    <Point className={styles.img}/>
                    <div className={styles.text}><Htag tag={'link'}>Россия, г. Москва, Ленинский пр-кт д 64/2 -
                        146</Htag></div>
                </div>
                <div className={cn(styles.dropElement, {
                    [styles.activeMenu]: openServices === true,
                    [styles.disableMenu]: openServices === false
                })}>
                    <Htag tag={'link'}>+375 (29) 377-88-53</Htag>
                </div>
            </div>

        </div>
    );
};

