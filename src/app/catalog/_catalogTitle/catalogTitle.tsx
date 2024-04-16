import React from 'react';
import styles from './catalogTitle.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {CATALOG, MAIN} from "@/const/routes";
import {Htag} from "@/components/Htag";

interface CatalogTitlePropsType {
    title: string;
    loading: boolean;
}

export const CatalogTitle = ({title, loading}:CatalogTitlePropsType) => {


    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: title, url: ''},
    ]

    return (
        <div className={styles.main}>
            {!loading&&<nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>}
            {!loading&&<div className={styles.title}><Htag tag={'h1'}>{title}</Htag></div>}
        </div>
    );
};

