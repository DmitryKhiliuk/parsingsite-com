import React from 'react';
import {Metadata} from "next";
import {MAIN, URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from '../product-category/[slug]/products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {ProductCard} from "@/components/productCard";

async function getData(count: string) {

    /* const urlCat = `${HOST}/products?category=${category}&per_page=${count}&status=publish`
     const emptyUrl = `${HOST}/products?per_page=${count}&status=publish`
     const url = category === 'all' ? emptyUrl : urlCat*/

    const url = `${URL}/graphql`

    const query = `query ProductsForCategories {
          products( where: {status: "publish", orderby: {field: MENU_ORDER, order: ASC}}, first: ${count?count:9},) {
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
}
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

    const cat = await getData(searchParams.per_page)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: ''},
    ]

    return (
        <>
            {cat.length ? <div className={styles.main}>
                    <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                    <div className={styles.topPanel}>
                        <div className={styles.titleBox}>
                            <div className={styles.title}><Htag tag={'h1'}>Каталог</Htag></div>
                        </div>
                    </div>
                    <CatalogMenu type={'catalog'}/>
                    <div className={styles.cards}>
                        {cat.map((el: any) => {
                            if (el.image.sourceUrl) {
                                return <ProductCard key={el.databaseId}
                                                    id={el.databaseId}
                                                    image={el.image.sourceUrl ? el.image.sourceUrl : '/product-default.png'}
                                                    title={el.name}
                                                    slug={el.slug}
                                                    desc={el.shortDescription}
                                                    type={'categories'}
                                />
                            }

                        })}
                    </div>
                    {cat[1] && <div className={styles.button}>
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