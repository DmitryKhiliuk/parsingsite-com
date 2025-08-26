import React from 'react';
import Link from "next/link";
import Image from "next/image";
import styles from './breadCrumbs.module.sass'
import cn from "classnames";
import {CrumbsType} from "@/types/types";

// Тип пропсов для компонента хлебных крошек
interface BreadCrumbsPropsType {
    data: CrumbsType[]
}

export const BreadCrumbs = ({data}: BreadCrumbsPropsType) => {
    return (
        // Основной контейнер хлебных крошек
        <ol className={styles.main}>
            {/* Перебор элементов хлебных крошек */}
            {data.map((el, index) => {
                if (index < data.length-1) {
                    // Активный элемент с ссылкой и иконкой-разделителем
                    return <li className={cn(styles.item, index < data.length-1 && styles.active)} key={el.url}><Link href={el.url}>{el.label}</Link>{ index < data.length-1 &&
                        <Image
                            src="/icons/breadcrumbsIcons.svg"
                            width={24}
                            height={24}
                            alt="close"

                        />
                    }</li>
                } else {
                    // Последний элемент (текущая страница)
                    return <div key={el.url} className={styles.item}>{el.label}</div>
                }
            })}
        </ol>
    );
};
