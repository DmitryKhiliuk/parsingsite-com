import React from 'react';
import {CATALOG, MAIN, URL} from "@/const/routes";
import {ProductCard} from "@/app/catalogSearch/_productCard";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import {CatalogMenu} from "@/app/catalogSearch/_catalogMenu/catalogMenu";
import type {Metadata} from "next";


async function getData(category: string, count: string) {

    /* const urlCat = `${HOST}/products?category=${category}&per_page=${count}&status=publish`
     const emptyUrl = `${HOST}/products?per_page=${count}&status=publish`
     const url = category === 'all' ? emptyUrl : urlCat*/

    const url = `${URL}/graphql`

    const categoriesIdQuery = `query Products {
          products(first: ${count}, where: {categoryId: ${category}, status: "publish"}) {
            nodes {
              name
              databaseId
              shortDescription(format: RENDERED)
              slug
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
    const categoriesAllQuery = `query ProductsForCategories {
          products(first: ${count}, where: {status: "publish"}) {
            nodes {
              name
              databaseId
              shortDescription(format: RENDERED)
              slug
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
    const query = category === 'all' ? categoriesAllQuery : categoriesIdQuery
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

    const hasNextPage = res.data.products.pageInfo.hasNextPage

    return [res.data.products.nodes, hasNextPage];
}

async function getCategory(category: string) {

    const url = `${URL}/graphql`


    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const id = category === 'all' ? '60' : category

    const query = `query ProductsTitleForCategories {
        productCategories(where: {include: ${id}}) {
            nodes {
                seo {
                    title
                    metaDesc
                }
                name
            }
        }
    }`

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query
        }),

    })

    const res = await response.json();

    return res.data.productCategories.nodes[0];
}

export async function generateMetadata({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    const catForTitle = await getCategory(params.category)

    if (params.category === 'all') {
        return {
            title: 'Каталог | Все категории',
            description: "Каталог - . Парсинг сайтов .Заказать парсинг сайтов, товаров. Получение и обновление данных в Excel формате."
        }
    }
    return {
        title: catForTitle.seo.title,
        description: catForTitle.seo.metaDesc
    }
}

const Products = async ({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}) => {

    const cat = await getData(params.category, searchParams.per_page)
    const catForTitle = await getCategory(params.category)
    const titleCrumbs = params.category === 'all' ? 'Все категории' : catForTitle.name
    const title = params.category === 'all' ? 'Каталог' : catForTitle.name
    console.log('title', catForTitle.name)
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: titleCrumbs, url: ''},
    ]

    return (
        <>
            {cat.length && catForTitle ? <div className={styles.main}>
                <div className={styles.topPanel}>
                    <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                    <div className={styles.title}><Htag tag={'h1'}>{title}</Htag></div>
                </div>
                <CatalogMenu type={'catalog'}/>
                <div className={styles.cards}>
                    {cat[0].map((el) => {
                        if (el.image.sourceUrl) {
                            return <ProductCard key={el.databaseId}
                                                id={el.databaseId}
                                                image={el.image.sourceUrl}
                                                title={el.name}
                                                slug={el.slug}
                                                desc={el.shortDescription}
                                                category={titleCrumbs}
                                                categoryId={params.category}
                                                type={'categories'}
                            />
                        }

                    })}
                </div>
                {cat[1]  && <div className={styles.button}>
                    <Link scroll={false} href={{query: {per_page: ((+searchParams.per_page + 9).toString())}}}>
                        <ButtonComponent apperance={'secondary'} size={'large'} type={'button'}>
                            <Htag tag={'link'}>Загрузить еще</Htag>
                        </ButtonComponent>
                    </Link>
                </div>}

            </div> : <Htag tag={'h6'}>404</Htag>}
        </>


    );
};

export default Products;

