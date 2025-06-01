import React from 'react';
import {BLOG, CATEGORY, MAIN, OLD_URL, WP} from "@/const/routes";
import styles from './products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import {BlogCard} from "@/app/blog/_blogCard";
import type {Metadata, ResolvingMetadata} from "next";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {CrumbsType} from "@/types/types";


async function getData(category: string, count: string) {

    const urlCat = `${WP}/posts?categories=${category}&per_page=${count}&status=publish`
    const emptyUrl = `${WP}/posts?per_page=${count}&status=publish`
    const url = category === 'all' ? emptyUrl : urlCat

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

    const countHead = response.headers.get('X-Wp-Total')

    const json = await response.json()

    return [json, countHead]
}

async function getCategory(category: string) {

    const url = `${WP}/categories?slug=${category}`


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
    return response.json()
}

async function getDataPage() {

    const url = `${WP}/blog`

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


export async function generateMetadata({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    const catForTitle = await getCategory(params.category)
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo;
    if (params.category === 'all') {
        return {
            title: seo.title,
            description: seo.description,
            keywords: seo.keywords
        };
    }
    return {
        title: catForTitle[0].yoast_head_json.title,
        description: catForTitle[0].yoast_head_json.description,
        alternates: {
            canonical: `${OLD_URL}${BLOG}/categories/${params.category}`,
        },
    }
}


const Products = async ({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}) => {
    const catForTitle = await getCategory(params.category)
    const cat = await getData(catForTitle.length ? catForTitle[0].id : 'all', searchParams.per_page || '9')
    const titleCrumbs = params.category === 'all' ? 'Все категории' : catForTitle[0].name
    const title = params.category === 'all' ? 'Блог' : catForTitle[0].name
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Блог', url: BLOG},
        {label: titleCrumbs, url: ''},
    ]
    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>{title}</Htag></div>
            </div>
            <CatalogMenu type={'blog'}/>
            <div className={styles.cards}>
                {cat[0].map((el) => {

                    return <BlogCard key={el.id}
                                     id={el.id}
                                     date={el.date}
                                     title={el.title.rendered}
                                     description={el.excerpt.rendered}
                                     url={el.yoast_head_json.og_image[0].url}
                                     category={titleCrumbs}
                                     categoryId={params.category}
                                     type={'categories'}
                    />


                })}
            </div>
            {cat[1] > cat[0].length && <div className={styles.button}>
                <Link scroll={false} href={{query: {per_page: (((+searchParams.per_page ? +searchParams.per_page : 9) + 9).toString())}}}>
                    <ButtonComponent apperance={'secondary'} size={'large'} type={'button'}>
                        <Htag tag={'link'}>Загрузить еще</Htag>
                    </ButtonComponent>
                </Link>
            </div>}

        </div>

    );
};

export default Products;