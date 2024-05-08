import React from 'react';
import Link from "next/link";
import {oauth} from "@/utils/oauth";
import {CATALOG, MAIN, URL} from "@/const/routes";
import styles from "@/app/catalogSearch/categories/[category]/products.module.sass";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {ProductCard} from "@/app/catalogSearch/_productCard";
import {ButtonComponent} from "@/components/button";
import {CatalogMenu} from "@/app/catalogSearch/_catalogMenu/catalogMenu";
import type {Metadata} from "next";


async function getData(tag:string, count: string) {

    //const url = `${HOST}/products?tag=${tag}&per_page=${count}&status=publish`
    const url = `${URL}/graphql`

    const requestData = {
        url,
        method: 'POST',
    };

    const query = `query ProductsForTags {
          products(first: ${count}, where: {tagId: ${tag}, status: "publish"}) {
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

    const headers = oauth.toHeader(oauth.authorize(requestData));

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
    console.log(res)
    const hasNextPage = res.data.products.pageInfo.hasNextPage

    return [res.data.products.nodes, hasNextPage];
}

async function getTag(tag:string) {

    const url = `${URL}/graphql`


    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const query = `query ProductsTitleForTags {
        productTags(where: {include: ${tag}}) {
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

    return res.data.productTags.nodes[0];
}

export async function generateMetadata({ params, searchParams }: { params: {tag: string}, searchParams: {[key: string]: string} }): Promise<Metadata> {
    const catForTitle = await getTag(params.tag)

    return {
        title: catForTitle.seo.title,
        description: catForTitle.seo.metaDesc
    }
}

const Tags = async ({ params, searchParams }: { params: {tag: string}, searchParams: {[key: string]: string} }) => {

    const tagsProduct = await getData(params.tag, searchParams.per_page)
    const tagsForTitle = await getTag(params.tag)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: tagsForTitle.name, url: ''},
    ]
    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>{tagsForTitle.name}</Htag></div>
            </div>
            <CatalogMenu type={'catalog'}/>
            <div className={styles.cards}>
                {tagsProduct[0].map((el) => {
                    if (el.image.sourceUrl) {
                        return <ProductCard key={el.databaseId}
                                            id={el.databaseId}
                                            image={el.image.sourceUrl}
                                            title={el.name}
                                            slug={el.slug}
                                            desc={el.shortDescription}
                                            category={tagsForTitle.name}
                                            categoryId={params.tag}
                                            type={'tags'}
                        />
                    }

                })}
            </div>
            {tagsProduct[1] > tagsProduct[0].length && <div className={styles.button}>
                <Link scroll={false} href={{query: {per_page: ((+searchParams.per_page + 9).toString())}}}>
                    <ButtonComponent apperance={'secondary'} size={'large'} type={'button'}>
                        <Htag tag={'link'}>Загрузить еще</Htag>
                    </ButtonComponent>
                </Link>
            </div>}

        </div>
    );
};

export default Tags;