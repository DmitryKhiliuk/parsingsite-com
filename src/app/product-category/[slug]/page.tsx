import React, {Suspense} from 'react';
import {CATALOG, CATEGORY, HOST, MAIN, OLD_URL, URL} from "@/const/routes";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import type {Metadata} from "next";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {CrumbsType} from "@/types/types";
import {PaginationComp} from "@/components/paginationComp";
import {PAGE_SIZE} from "@/const/other";
import {fixWordPressText} from "@/utils/descriptionFormat";

const ProductsCardsListClient = React.lazy(() => import("@/components/productsCardsListClient/productsCardsListClient"));
const ProductsAutoCardsListClient = React.lazy(() => import("@/components/productsAutoCardsListClient/productsAutoCardsListClient"));


async function getSecondData(slug: string) {
    const url = `${URL}/graphql`
    const query = `query ProductsForCategories {
  products(
    where: {status: "publish", orderby: {field: MENU_ORDER, order: ASC}, category: "${slug}"}
    first: 999
  ) {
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
      hasPreviousPage
      startCursor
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

let totalPages: string | null = ''

async function getData(slug: string, page: string = '1') {
    const url = `${HOST}/products?status=publish&orderby=menu_order&order=asc&per_page=${PAGE_SIZE}&page=${page}&category_slug=${slug}`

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

    const query = `query ProductsTitleForCategories {
        productCategories(where: {slug: "${slug}"}) {
    nodes {
      seo {
        title
        metaDesc
      }
      name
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
        description: catForTitle.seo.metaDesc,
        alternates: {
            canonical: `${OLD_URL}${CATEGORY}/${params.slug}`,
        },
    }
}

async function getCategories(slug: string) {
    //const url = `${HOST}/products/categories?hide_empty=true&per_page=100`;
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {

        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query: `query ProductsCategories {
                productCategories(where: {hideEmpty: true, slug: "${slug}"}, first: 100) {
                    nodes {
                        databaseId
                        name
                        count
                        slug
                        description
                    }
                }
            }`
        }),
    })
    const res = await response.json();

    return res.data.productCategories.nodes;
}

const Products = async ({params, searchParams}: {
    params: { slug: string },
    searchParams: { [key: string]: string }
}) => {

    // Получаем список категорий для отображения
    const category = await getCategories(params.slug)
    const id = category[0].databaseId
    // В зависимости от id выбираем источник данных (основной или альтернативный)

    // Формируем хлебные крошки для навигации
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Портфолио', url: CATALOG},
        {label: category[0].name.split(':')[0], url: ''},
    ]
    const fixDescription = category[0].description ? fixWordPressText(category[0].description) : ''

    return (
        <>
            {/* Если есть товары и категория, отображаем страницу категории */}
            <div className={styles.main}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.topPanel}>
                    <div className={styles.titleBox}>
                        <div className={styles.title}><Htag tag={'h1catalog'}>{category[0].name}</Htag></div>
                        <div className={styles.desc}>
                            <div dangerouslySetInnerHTML={{__html: fixDescription.split('<br /><br />')[0]}}/>
                        </div>
                    </div>
                </div>
                {/* Меню Портфолио */}
                <CatalogMenu type={'catalog'}/>

                {
                    (params.slug === "avtokatalog" || params.slug === "original-catalog") ?
                        <Suspense fallback={<div>Загрузка...</div>}> <ProductsAutoCardsListClient slug={params.slug}/></Suspense>:
                        <Suspense fallback={<div>Загрузка...</div>}>
                            <ProductsCardsListClient slug={params.slug} page={searchParams.page}/>
                        </Suspense>
                }


                <div style={{height: 20}}></div>
                {fixDescription.split('<br /><br />')[1] && <div className={styles.topPanel}>
                    <div className={styles.titleBox}>
                        <div className={styles.desc}>
                            <div dangerouslySetInnerHTML={{__html: fixDescription.split('<br /><br />')[1]}}/>
                        </div>
                    </div>
                </div>}
                {(id !== 307 && id !== 309) && totalPages && +totalPages > PAGE_SIZE && <div className={styles.button}>
                    <PaginationComp totalPages={totalPages}/>
                </div>}
            </div>
        </>


    );
};

export default Products;
