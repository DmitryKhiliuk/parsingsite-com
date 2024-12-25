import React from 'react';
import {CASES, MAIN} from "@/const/routes";
import styles from './casesItem.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";

const Page = ({params}:{params: {slug: string}}) => {

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Кейсы', url: CASES},
        {label: params.slug, url: ''},
    ]

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <div><BreadCrumbs data={crumbs}/></div>
                </div>
            </div>
        </div>
    );
};

export default Page;