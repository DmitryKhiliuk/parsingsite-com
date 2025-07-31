import styles from "@/app/cases/categories/[category]/products.module.sass";
import React from "react";
import {getDataCustomCases} from "@/requests/cases";
import {CrumbsType} from "@/types/types";
import {BLOG, MAIN} from "@/const/routes";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";

const Page = async ({params,}: {
    params: { category: string, sub: string },
}) => {

    const dataSource = await getDataCustomCases(params.category)
    const data = dataSource.filter((el) => el.case.category.subCategory.slug === params.sub)
    const title = data[0]?.case.category.name
    const subTitle = data[0]?.case.category.subCategory.name

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Кейсы', url: BLOG},
        {label: title, url: ''},
        {label: subTitle, url: ''},
    ]

    console.log('dataSource', data)
    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>Кейсы</Htag></div>
            </div>
            {params.sub}
        </div>

    );
};

export default Page;