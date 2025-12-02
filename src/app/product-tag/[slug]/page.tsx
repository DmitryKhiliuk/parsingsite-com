import React from 'react';
import {CATALOG, HOST, MAIN, OLD_URL, TAG, URL} from "@/const/routes";
import {ProductCard} from "@/components/productCard";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import type {Metadata} from "next";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {CrumbsType} from "@/types/types";
import {PaginationComp} from "@/components/paginationComp";
import {PAGE_SIZE} from "@/const/other";


let totalPages: string | null = ''

async function getData(id: string, page: string = '1'){
    const url = `${HOST}/products?status=publish&orderby=menu_order&order=asc&per_page=${PAGE_SIZE}&page=${page}&tag=${id}`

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

async function getCategory(slug: string) {

    const url = `${URL}/graphql`


    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const query = `query ProductsTitleForTags {
        productTags(where: {slug: "${slug}"}) {
            nodes {
                seo {
                    title
                    metaDesc
                }
                name
                databaseId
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

export async function generateMetadata({params, searchParams}: {
    params: { slug: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    const catForTitle = await getCategory(params.slug)

    return {
        title: catForTitle.seo.title,
        description: catForTitle.seo.metaDesc,
        alternates: {
            canonical: `${OLD_URL}${TAG}/${params.slug}`,
        },
    }
}

const Products = async ({params, searchParams}: {
    params: { slug: string },
    searchParams: { [key: string]: string }
}) => {
    const catForTitle = await getCategory(params.slug)
    const cat = await getData(catForTitle.databaseId, searchParams.page)

    // Формируем хлебные крошки для навигации по тегу
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Портфолио', url: CATALOG},
        {label: catForTitle.name, url: ''},
    ]

    return (
        <>
            {/* Если есть товары и категория, отображаем страницу тега */}
            {cat.length && catForTitle ? <div className={styles.main}>
                <div className={styles.topPanel}>
                    <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                    <div className={styles.title}><Htag tag={'h1'}>{catForTitle.name}</Htag></div>
                </div>
                {/* Меню Портфолио */}
                <CatalogMenu type={'catalog'}/>
                <div className={styles.cards}>
                    {/* Выводим карточки товаров по тегу */}
                    {cat.map((el) => {
                        if (el.images[0].src) {
                            return <ProductCard key={el.databaseId}
                                                id={el.databaseId}
                                                image={el.images[0].src}
                                                title={el.name}
                                                slug={el.slug}
                                                desc={el.short_description}
                                                category={catForTitle.name}
                                                type={'categories'}
                            />
                        }

                    })}
                </div>
                {/* Пагинация, если товаров больше 9 */}
                {cat && totalPages && +totalPages > PAGE_SIZE  && <div className={styles.button}>
                    <PaginationComp totalPages={totalPages}/>
                </div>}

            </div> : <Htag tag={'h6'}>404</Htag>}
            {/* Если нет товаров или категории, показываем 404 */}
        </>


    );
};

export default Products;
