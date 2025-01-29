import React from 'react';
import Link from "next/link";
import Image from "next/image";
import styles from './breadCrumbs.module.sass'
import cn from "classnames";
import {CrumbsType} from "@/types/types";

interface BreadCrumbsPropsType {
    data: CrumbsType[]
}

export const BreadCrumbs = ({data}: BreadCrumbsPropsType) => {
    return (
        <ol className={styles.main}>
            {data.map((el, index) => {
                if (index < data.length-1) {
                    return <li className={cn(styles.item, index < data.length-1 && styles.active)} key={el.url}><Link href={el.url}>{el.label}</Link>{ index < data.length-1 &&
                        <Image
                            src="/icons/breadcrumbsIcons.svg"
                            width={24}
                            height={24}
                            alt="close"

                        />
                    }</li>
                } else {
                    return <div key={el.url} className={styles.item}>{el.label}</div>
                }


            })}
        </ol>
    );
};

