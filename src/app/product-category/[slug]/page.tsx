import React from 'react';
import {CATALOG, CATEGORY, HOST, MAIN, OLD_URL, URL} from "@/const/routes";
import {ProductCard} from "@/components/productCard";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import type {Metadata} from "next";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import cn from "classnames";
import Image from "next/image";
import {CrumbsType} from "@/types/types";
import {PaginationComp} from "@/components/paginationComp";
import {PAGE_SIZE} from "@/const/other";
import {fixWordPressText} from "@/utils/descriptionFormat";


async function getSecondData(slug: string) {
    const url = `${URL}/graphql`
    const query = `query ProductsForCategories {
  products(
    where: {status: "publish", orderby: {field: MENU_ORDER, order: ASC}, categoryId: ${slug}}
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

async function getData(id: string, page: string = '1') {
    const url = `${HOST}/products?status=publish&orderby=menu_order&order=asc&per_page=${PAGE_SIZE}&page=${page}&category=${id}`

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

async function getCategories() {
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
                productCategories(where: {hideEmpty: true}, first: 100) {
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
    const categories = await getCategories()
    // Находим категорию по slug из параметров
    const catForTitle = categories.find((el) => el.slug === params.slug)
    // Получаем id категории
    const id = catForTitle.databaseId
    // В зависимости от id выбираем источник данных (основной или альтернативный)
    const cat = (id !== 307 && id !== 309) ? await getData(id, searchParams.page) : await getSecondData(id)
    // Формируем хлебные крошки для навигации
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Портфолио', url: CATALOG},
        {label: catForTitle.name.split(':')[0], url: ''},
    ]
    const fixDescription = catForTitle.description ? fixWordPressText(catForTitle.description) : ''
    console.log(fixDescription.split('<br /><br />'))
    return (
        <>
            {/* Если есть товары и категория, отображаем страницу категории */}
            {cat.length && catForTitle ? <div className={styles.main}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.topPanel}>
                    <div className={styles.titleBox}>
                        <div className={styles.title}><Htag tag={'h1catalog'}>{catForTitle.name}</Htag></div>
                        <div className={styles.desc}>
                            <div dangerouslySetInnerHTML={{__html: fixDescription.split('<br /><br />')[0]}}/>
                        </div>
                    </div>
                </div>
                {/* Меню Портфолио */}
                <CatalogMenu type={'catalog'}/>
                <div className={cn((id === 307 || id === 309) ? styles.autocards : styles.cards)}>
                    {/* Выводим карточки товаров по категории */}
                    {cat && cat.map((el) => {
                        if ((id !== 307 && id !== 309)) {
                            return <ProductCard key={el.databaseId}
                                                id={el.databaseId}
                                                image={el.images[0].src ? el.images[0].src : '/product-default.png'}
                                                title={el.name}
                                                slug={el.slug}
                                                desc={el.short_description}
                                                category={catForTitle.name}
                                                type={'categories'}
                            />
                        } else {
                            return <Link href={`/product/${el.slug}`} key={el.databaseId} className={styles.link}>
                                <div className={styles.autoCard}>
                                    <Image
                                        src={el.image.sourceUrl}
                                        fill={true}
                                        alt="about"
                                        className={styles.img}
                                        quality={100}
                                    />

                                </div>
                                <div className={styles.title}>{el.name}</div>
                            </Link>
                        }

                    })}
                </div>
                <div style={{height: 20}}></div>
                <div className={styles.topPanel}>
                    <div className={styles.titleBox}>
                        <div className={styles.desc}>
                            <div dangerouslySetInnerHTML={{__html: fixDescription.split('<br /><br />')[1]}}/>
                        </div>
                    </div>
                </div>
                {(id !== 307 && id !== 309) && totalPages && +totalPages > PAGE_SIZE && <div className={styles.button}>
                    <PaginationComp totalPages={totalPages}/>
                </div>}
            </div> : <Htag tag={'h6'}>404</Htag>}
            {/* Если нет товаров или категории, показываем 404 */}
        </>


    );
};

export default Products;
