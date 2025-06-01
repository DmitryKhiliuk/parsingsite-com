import React from 'react';
import {BLOG, CATALOG, CATEGORY, HOST, MAIN, OLD_URL, TAG, URL, WP} from "@/const/routes";
import {ProductCard} from "@/components/productCard";
import styles from '../../categories/[category]/products.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import {BlogCard} from "@/app/blog/_blogCard";
import type {Metadata} from "next";
import {CrumbsType} from "@/types/types";


async function getData(tag: string, count: string) {

    const url = `${WP}/posts?tags=${tag}&per_page=${count}&status=publish`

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

async function getCategory(tag: string) {

    //const url = `${WP}/tags/${category}`
    const url = `${URL}/graphql`

    const requestData = {
        url,
        method: 'POST',
    };


    const headers = oauth.toHeader(oauth.authorize(requestData));

    const query = `query BlogTagTitle {
      tags(where: {include: "${tag}"}) {
        nodes {
          seo {
            metaDesc
            title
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

    return res.data.tags.nodes[0];
}


export async function generateMetadata({params, searchParams}: {
    params: { tag: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    const catForTitle = await getCategory(params.tag)
    return {
        title: catForTitle.seo.title,
        description: catForTitle.seo.metaDesc,
        alternates: {
            canonical: `${OLD_URL}${BLOG}/tags/${params.tag}?per_page=9`,
        },
    }
}

const Products = async ({params, searchParams}: {
    params: { tag: string },
    searchParams: { [key: string]: string }
}) => {

    const tagsProduct = await getData(params.tag, searchParams.per_page || '9')

    const tagForTitle = await getCategory(params.tag)


    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Блог', url: BLOG},
        {label: tagForTitle.name, url: ''},
    ]
    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>{tagForTitle.name}</Htag></div>
            </div>
            <div className={styles.cards}>
                {tagsProduct[0].map((el) => {

                    return <BlogCard key={el.id}
                                     id={el.id}
                                     date={el.date}
                                     title={el.title.rendered}
                                     description={el.excerpt.rendered}
                                     url={el.yoast_head_json.og_image[0].url}
                                     category={tagForTitle.name}
                                     categoryId={params.tag}
                                     type={'categories'}
                    />


                })}
            </div>
            {tagsProduct[1] > tagsProduct[0].length && <div className={styles.button}>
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