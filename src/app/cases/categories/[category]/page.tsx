import React from 'react';
import {Metadata} from "next";
import {CASES, MAIN} from "@/const/routes";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {CrumbsType} from "@/types/types";
import {getDataCustomCases} from "@/requests/cases";
import {CaseCard} from "@/app/cases/_caseCard";


export async function generateMetadata({params}: {
    params: { category: string },
}): Promise<Metadata> {
    if (params.category === 'all') {
        return {
            title: 'Кейсы parsingsite.ru: Веб-приложения, ИИ-решения, и интеллектуальные решения для парсинга данных',
            keywords: 'кейсы веб-приложения, кейсы парсинг, кейсы ИИ',
            description: 'Кейсы parsingsite.ru: Веб-приложения, ИИ-решения, и интеллектуальные решения для парсинга данных'
        };
    }
    const data = await getDataCustomCases(params.category);
    const h1 = data[0].case.category.name;
    return {
        title: `Кейсы: ${h1} – parsingsite.ru`,
        description: `${h1} – работаем по всей России и СНГ`,
    };
}


const Products = async ({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}) => {



    const data = await getDataCustomCases(params.category)

    const title = params.category !== 'all' ? data[0].case.category.name : 'Наши Кейсы';


    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Кейсы', url: `${CASES}/categories/all`},
        {label: title, url: ''},
    ]
    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>{title}</Htag></div>
            </div>
            <CatalogMenu type={'cases'}/>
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