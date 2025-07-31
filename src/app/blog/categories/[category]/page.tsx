import React from 'react';
import {BLOG, MAIN, OLD_URL} from "@/const/routes";
import type {Metadata} from "next";
import {CrumbsType} from "@/types/types";
import {getCategoryForBlog, getDataForBlog, getDataPageForBlog} from "@/requests/blog/forBlog";
import {BlogPageList} from "@/app/blog/_blogPageList";


export async function generateMetadata({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    const catForTitle = await getCategoryForBlog(params.category)
    const dataPage = await getDataPageForBlog();
    const seo = dataPage[0].acf.seo;
    if (params.category === 'all') {
        return {
            title: seo.title,
            description: seo.description,
            keywords: seo.keywords,
            alternates: {
                canonical: `${OLD_URL}${BLOG}/categories/${params.category}`,
            },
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
    const catForTitle = await getCategoryForBlog(params.category)
    const cat = await getDataForBlog(catForTitle.length ? catForTitle[0].id : 'all', searchParams.per_page || '9')
    const titleCrumbs = params.category === 'all' ? 'Все категории' : catForTitle[0].name
    const title = params.category === 'all' ? 'Блог' : catForTitle[0].name
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Блог', url: BLOG},
        {label: titleCrumbs, url: ''},
    ]
    return <BlogPageList title={title} cat={cat} crumbs={crumbs} searchParams={searchParams} />;
};

export default Products;