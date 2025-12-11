import React from 'react';
import {ArticlePage} from "@/app/blog/_articlePage";
import type {Metadata} from "next";
import {BLOG, OLD_URL} from "@/const/routes";
import {headers} from "next/headers";
import {getPost} from "@/requests/blog/forBlog";
import {ProductsInBlog} from "@/components/productsInBlog/productsInBlog";


// Генерируем SEO-метаданные для страницы поста блога
export async function generateMetadata({params, searchParams}: {
    params: { id: string },
    searchParams: { type: string, category: string, categoryId: string }
}): Promise<Metadata> {
    // Получаем данные поста по id
    const blog = await getPost(params.id)
    return {
        title: blog[0].yoast_head_json.title,
        description: blog[0].yoast_head_json.description,
        alternates: {
            canonical: `${OLD_URL}${BLOG}/${params.id}`,
        },
    }
}

// Основной компонент страницы поста блога
const Page = ({params, searchParams}: {
    params: { id: string },
    searchParams: { type: string, category: string, categoryId: string }
}) => {
    // Получаем предыдущий URL для хлебных крошек (если есть)
    const headersList = headers();
    const previousUrl = headersList.get('referer') || null;
    // Рендерим компонент ArticlePage с передачей предыдущего URL и id поста
    return (
        <div>
            <ProductsInBlog/>
            <ArticlePage previous={previousUrl} id={params.id}/>
        </div>
    );
};

export default Page;