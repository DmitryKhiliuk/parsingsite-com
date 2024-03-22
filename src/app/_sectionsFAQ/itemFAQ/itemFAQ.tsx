import React, {useState} from 'react';
import styles from './itemFaq.module.sass'
import {AccordionTab} from "primereact/accordion";
import Image from "next/image";
import cn from "classnames";

interface ItemFAQPropsType {
    title: string
    text: string
    active: boolean
}
export const ItemFaq = ({title, text, active}:ItemFAQPropsType) => {

    const iconCollapse = <Image
        src="/icons/collapseStr.svg"
        width={40}
        height={40}
        className={cn(styles.iconCollapse, active && styles.active)}
        alt="collapse"
    />

    return (
        <div className={styles.item}>
            <AccordionTab header={<div className={styles.header} ><div>{title}</div><div>{iconCollapse}</div></div>} >
                <p>{text}</p>
            </AccordionTab>
        </div>
    );
};

