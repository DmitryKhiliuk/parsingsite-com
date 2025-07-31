import React from 'react';
import {BLOG, CATEGORY, MAIN, OLD_URL, WP} from "@/const/routes";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import {BlogCard} from "@/app/blog/_blogCard";
import type {Metadata, ResolvingMetadata} from "next";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {CrumbsType} from "@/types/types";
import {getDataCustomCases} from "@/requests/cases";
import {CaseCard} from "@/app/cases/_caseCard";




/*export async function generateMetadata({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    const catForTitle = await getCategory(params.category)
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo;
    if (params.category === 'all') {
        return {
            title: seo.title,
            description: seo.description,
            keywords: seo.keywords,
            alternates: {
                canonical: `${OLD_URL}${BLOG}/categories/${params.category}`,
            },
        };
    }
    return {
        title: catForTitle[0].yoast_head_json.title,
        description: catForTitle[0].yoast_head_json.description,
        alternates: {
            canonical: `${OLD_URL}${BLOG}/categories/${params.category}`,
        },
    }
}*/


const Products = async ({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}) => {


   /* const catForTitle = await getDataCustomCases(params.category)
    const cat = await getData(catForTitle.length ? catForTitle[0].id : 'all', searchParams.per_page || '9')
    const titleCrumbs = params.category === 'all' ? 'Все категории' : catForTitle[0].name
    const title = params.category === 'all' ? 'Блог' : catForTitle[0].name*/

    const data = await getDataCustomCases(params.category)
    console.log(data)
    const title = data[0].case.category.name;


    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Блог', url: BLOG},
        {label: title, url: ''},
    ]
    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>{title}</Htag></div>
            </div>
            <CatalogMenu type={'blog'}/>
            <div className={styles.cards}>
                {data.map((el,) => {

                    return <CaseCard key={el.id} data={el.case}/>



                })}
            </div>
            {/*{cat[1] > cat[0].length && <div className={styles.button}>
                <Link scroll={false} href={{query: {per_page: (((+searchParams.per_page ? +searchParams.per_page : 9) + 9).toString())}}}>
                    <ButtonComponent apperance={'secondary'} size={'large'} type={'button'}>
                        <Htag tag={'link'}>Загрузить еще</Htag>
                    </ButtonComponent>
                </Link>
            </div>}*/}

        </div>

    );
};

export default Products;