import React, {useState} from 'react';
import styles from './itemFaq.module.sass'
import {AccordionTab} from "primereact/accordion";
import Image from "next/image";
import cn from "classnames";

interface ItemFAQPropsType {
    active: boolean
}
export const ItemFaq = ({active}:ItemFAQPropsType) => {


    return (
        <div>
            <Image
                src="/icons/collapseStr.svg"
                width={40}
                height={40}
                className={cn(styles.icon, {
                    [styles.iconCollapse]: active,
                    [styles.active]: !active,
                })}
                alt="collapse"
            />
        </div>
    );
};

