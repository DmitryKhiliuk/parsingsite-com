import React from 'react';
import {BLOG, MAIN, OLD_URL} from "@/const/routes";
import type {Metadata} from "next";
import {CrumbsType} from "@/types/types";
import {getCategoryForBlog, getDataForBlog, getDataPageForBlog} from "@/requests/blog/forBlog";
import {BlogPageList} from "@/app/blog/_blogPageList";


// Генерация SEO-метаданных для страницы категории блога
export async function generateMetadata({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}): Promise<Metadata> {
    // Получаем данные категории для заголовка
    const catForTitle = await getCategoryForBlog(params.category)
    // Получаем общие SEO-данные страницы
    const dataPage = await getDataPageForBlog();
    const seo = dataPage[0].acf.seo;
    // Если выбрана категория "all", используем общие SEO-данные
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
    // Для конкретной категории используем её SEO-данные
    return {
        title: catForTitle[0].yoast_head_json.title,
        description: catForTitle[0].yoast_head_json.description,
        alternates: {
            canonical: `${OLD_URL}${BLOG}/categories/${params.category}`,
        },
    }
}

// Основной компонент страницы категории блога
const Products = async ({params, searchParams}: {
    params: { category: string },
    searchParams: { [key: string]: string }
}) => {
    // Получаем данные категории для заголовка
    const catForTitle = await getCategoryForBlog(params.category)
    // Получаем список постов блога по категории
    const cat = await getDataForBlog(catForTitle.length ? catForTitle[0].id : 'all', searchParams.per_page || '9')
    // Определяем название для хлебных крошек и заголовка
    const titleCrumbs = params.category === 'all' ? 'Все категории' : catForTitle[0].name
    const title = params.category === 'all' ? 'Блог' : catForTitle[0].name
    // Формируем массив хлебных крошек для навигации
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Блог', url: BLOG},
        {label: titleCrumbs, url: ''},
    ]
    // Рендерим компонент списка постов блога с заголовком и хлебными крошками
    return <BlogPageList title={title} cat={cat} crumbs={crumbs} searchParams={searchParams} />;
};

export default Products;