import styles from "@/app/cases/categories/[category]/products.module.sass";
import React from "react";
import {getDataCustomCases} from "@/requests/cases";
import {CrumbsType} from "@/types/types";
import {BLOG, CASES, MAIN} from "@/const/routes";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {CaseCard} from "@/app/cases/_caseCard";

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
        {label: title, url: `${CASES}/categories/${title}`},
        {label: subTitle, url: ''},
    ]

    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>{subTitle}</Htag></div>
            </div>
            <CatalogMenu type={'cases'}/>
            <div className={styles.cards}>
                {data.map((el,) => {
                    return <CaseCard key={el.id} data={el.case}/>
                })}
            </div>
        </div>

    );
};

export default Page;