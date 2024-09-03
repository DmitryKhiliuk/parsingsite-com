import React from 'react';
import {CATALOG, MAIN, URL} from "@/const/routes";
import {ProductCard} from "@/components/productCard";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import type {Metadata} from "next";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import cn from "classnames";
import {log} from "node:util";


async function getData(slug: string, count: string) {

    const url = `${URL}/graphql`

    const query = `query ProductsForCategories {
          products(first: ${count?count:9}, where: {category: "${slug}", status: "publish"}) {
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

    const hasNextPage = res.data.products.pageInfo.hasNextPage



    return [res.data.products.nodes, hasNextPage];
}

async function getCategory(slug: string) {

    const url = `${URL}/graphql`


    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));


    const query = `query ProductsTitleForCategories {
        productCategories(where: {slug: "${slug}"}) {
            nodes {
                seo {
                    title
                    metaDesc
                }
                name,
                description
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
    params: { slug: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    const catForTitle = await getCategory(params.slug)

    return {
        title: catForTitle.seo.title,
        description: catForTitle.seo.metaDesc
    }
}

const Products = async ({params, searchParams}: {
    params: { slug: string },
    searchParams: { [key: string]: string }
}) => {

    const cat = await getData(params.slug, searchParams.per_page)

    const catForTitle = await getCategory(params.slug)



    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: catForTitle.name, url: ''},
    ]

    console.log(cat)

    return (
        <>
            {cat.length && catForTitle ? <div className={styles.main}>
                <div className={styles.topPanel}>
                    <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                    <div className={styles.titleBox}>
                        <div className={styles.title}><Htag tag={'h1'}>{catForTitle.name}</Htag></div>
                        <div className={cn(styles.desc, catForTitle.name.length > 20 && styles.hidden)}>{catForTitle.description}</div>
                    </div>
                </div>
                <CatalogMenu type={'catalog'}/>
                <div className={styles.cards}>
                    {cat[0].sort((a,b) => a.menuOrder - b.menuOrder).map((el) => {
                        if (el.image.sourceUrl) {
                            return <ProductCard key={el.databaseId}
                                                id={el.databaseId}
                                                image={el.image.sourceUrl}
                                                title={el.name}
                                                slug={el.slug}
                                                desc={el.shortDescription}
                                                category={catForTitle.name}
                                                type={'categories'}
                            />
                        }

                    })}
                </div>
                {cat[1]  && <div className={styles.button}>
                    <Link scroll={false} href={{query: {per_page: (searchParams.per_page ? (+searchParams.per_page + 9).toString() : 18)}}}>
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

