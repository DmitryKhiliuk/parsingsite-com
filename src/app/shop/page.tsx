import React from 'react';
import {Metadata} from "next";
import {HOST, MAIN, URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from '../product-category/[slug]/products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {ProductCard} from "@/components/productCard";
import {CrumbsType} from "@/types/types";
import {PaginationComp} from "@/components/paginationComp";
import {log} from "node:util";
import to = gsap.to;

let totalPages: string | null = ''

async function getDataRest(page: string = '1'){
    const url = `${HOST}/products?status=publish&orderby=menu_order&order=asc&per_page=9&page=${page}`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    totalPages = response.headers.get('X-WP-Total')

    return response.json()
}


/*async function getData(count: string) {

    const url = `${URL}/graphql`

    const query = `query ProductsForCategories {
          products( where: {status: "publish", categoryNotIn: ["avtokatalog", "original-catalog"],orderby: {field: MENU_ORDER, order: ASC}}, first: ${count?count:9},) {
            nodes {
              name
              databaseId
              shortDescription(format: RENDERED)
              slug
              menuOrder
              image {
                 sourceUrl
              }
            }
            pageInfo {
                hasNextPage
                endCursor
            }
          }
        }`
    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
            query
        }),
    })

    const res = await response.json();

    return res.data.products.nodes;
}*/
async function getDataPage() {

    const url = `${WP}/seocat?acf_format=standard`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    return response.json()
}

export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.catalog;
    return {
        title: seo.seo.title,
        description: seo.seo.description,
        keywords: seo.seo.keywords,
    };
}
const Page = async ({searchParams}: {
    searchParams: { [key: string]: string }
}) => {

    //const cat = await getData(searchParams.per_page)

    const test = await getDataRest(searchParams.page)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: ''},
    ]

    return (
        <>
            {test.length ? <div className={styles.main}>
                    <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                    <div className={styles.topPanel}>
                        <div className={styles.titleBox}>
                            <div className={styles.title}><Htag tag={'h1'}>Каталог</Htag></div>
                        </div>
                    </div>
                    <CatalogMenu type={'catalog'}/>
                    <div className={styles.cards}>
                        {test.map((el: any) => {
                            if (el.images[0].src) {
                                return <ProductCard key={el.databaseId}
                                                    id={el.databaseId}
                                                    image={el.images[0].src ? el.images[0].src : '/product-default.png'}
                                                    title={el.name}
                                                    slug={el.slug}
                                                    desc={el.short_description}
                                                    type={'categories'}
                                />
                            }

                        })}
                    </div>
                    {test[1] && <div className={styles.button}>
                        <PaginationComp totalPages={totalPages}/>
                        <Link scroll={false}
                              href={{query: {per_page: (searchParams.per_page ? (+searchParams.per_page + 9).toString() : 18)}}}>
                            <ButtonComponent apperance={'secondary'} size={'large'} type={'button'}>
                                <Htag tag={'link'}>Загрузить еще</Htag>
                            </ButtonComponent>
                        </Link>
                    </div>}

                </div>
                : <Htag tag={'h6'}>404</Htag>}
            </>
    );
};

export default Page;