/*Страница каталога с выбором всех категорий*/
import React, {Suspense} from 'react';
import {Metadata} from "next";
import {CATALOG, HOST, MAIN, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from '../product-category/[slug]/products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {ProductCard} from "@/components/productCard";
import {CrumbsType} from "@/types/types";
import {PaginationComp} from "@/components/paginationComp";
import {PAGE_SIZE} from "@/const/other";
import {Skeleton} from 'primereact/skeleton';
const ProductsCardsListClient = React.lazy(() => import("@/components/productsCardsListClient/productsCardsListClient"));

let totalPages: string | null = ''

async function getDataRest(page: string = '1') {
    const url = `${HOST}/products?_fields=id,name,slug,images,short_description&status=publish&orderby=menu_order&order=asc&per_page=${PAGE_SIZE}&page=${page}`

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

/*seo*/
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

// Генерация SEO-метаданных для страницы
export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.catalog;
    return {
        title: seo.seo.title,
        description: seo.seo.description,
        keywords: seo.seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${CATALOG}`,
        },
    };
}

const Page = async ({searchParams}: {
    searchParams: { [key: string]: string }
}) => {

    // Получаем данные каталога с сервера, учитываем пагинацию
    //const test = await getDataRest(searchParams.page)
    const dataPage = await getDataPage()
    const description = dataPage[0].acf.catalog.description
    const descriptionBottom = dataPage[0].acf.catalog.description_bottom

    // Формируем хлебные крошки для навигации
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Портфолио', url: ''},
    ]
    return (
        <>
            {/* Если есть товары, отображаем каталог */}
            <div className={styles.main}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.topPanel}>
                    <Suspense fallback={<div>
                        <Skeleton height="2rem" className="mb-2"></Skeleton>
                        <Skeleton height="2rem" className="mb-2"></Skeleton>
                    </div>}>
                        <div className={styles.titleBox}>
                            <div className={styles.title}>
                                <Htag tag={'h1catalog'}>{dataPage[0].acf.catalog.title}</Htag>
                            </div>
                            <div className={styles.desc}>
                                <div dangerouslySetInnerHTML={{__html: description}}/>
                            </div>
                        </div>
                    </Suspense>
                </div>
                {/* Меню каталога */}
                <CatalogMenu type={'catalog'}/>
                {/*<div className={styles.cards}>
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
                </div>*/}
                <Suspense fallback={<div>Загрузка...</div>}>
                    <ProductsCardsListClient page={searchParams.page}/>
                </Suspense>
                {/* Пагинация, если есть несколько страниц */}
               {/* {test[1] && totalPages && <div className={styles.button}>
                    <PaginationComp totalPages={totalPages}/>
                </div>}*/}
                <div style={{height: 20}}></div>
                <div className={styles.topPanel}>
                    <div className={styles.titleBox}>
                        <Suspense fallback={<Skeleton height="2rem" className="mb-2"></Skeleton>}>
                            <div className={styles.desc}>
                                <div dangerouslySetInnerHTML={{__html: descriptionBottom}}/>
                            </div>
                        </Suspense>
                    </div>
                </div>

            </div>
            {/* Если нет товаров, показываем 404 */}
        </>
    );
};

export default Page;