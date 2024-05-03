import React from 'react';
import Link from "next/link";
import {oauth} from "@/utils/oauth";
import {CATALOG, HOST, MAIN} from "@/const/routes";
import styles from "@/app/catalogSearch/categories/[category]/products.module.sass";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {ProductCard} from "@/app/catalogSearch/_productCard";
import {ButtonComponent} from "@/components/button";
import {CatalogMenu} from "@/app/catalogSearch/_catalogMenu/catalogMenu";
import type {Metadata} from "next";

interface TagsPropsType {
    params: {
        tag: string
    }

}

async function getData(tag:string, count: string) {

    const url = `${HOST}/products?tag=${tag}&per_page=${count}&status=publish`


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

async function getTag(tag:string) {

    const url = `${HOST}/products/tags/${tag}`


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

export async function generateMetadata({ params, searchParams }: { params: {tag: string}, searchParams: {[key: string]: string} }): Promise<Metadata> {
    const catForTitle = await getTag(params.tag)

    return {
        title: catForTitle.yoast_head_json.title,
        description: catForTitle.yoast_head_json.description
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
                    if (el.images[0]) {
                        return <ProductCard key={el.id}
                                            id={el.id}
                                            image={el.images[0]!.src}
                                            title={el.name}
                                            desc={el.short_description}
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