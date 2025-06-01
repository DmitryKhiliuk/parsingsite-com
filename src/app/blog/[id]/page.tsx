import React from 'react';
import {ArticlePage} from "@/app/blog/_articlePage";
import type {Metadata} from "next";
import {AI, BLOG, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {headers} from "next/headers";


async function getPost(slug) {

    const url = `${WP}/posts?slug=${slug}`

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

export async function generateMetadata({params, searchParams}: {
    params: { id: string },
    searchParams: { type: string, category: string, categoryId: string }
}): Promise<Metadata> {
    console.log('params', params)
    const blog = await getPost(params.id)
    return {
        title: blog[0].yoast_head_json.title,
        description: blog[0].yoast_head_json.description,
        alternates: {
            canonical: `${OLD_URL}${BLOG}/${params.id}`,
        },
    }
}

const Page = ({params, searchParams}: {
    params: { id: string },
    searchParams: { type: string, category: string, categoryId: string }
}) => {
    const headersList = headers();
    const previousUrl = headersList.get('referer') || null;
    return (
        <div>
            <ArticlePage previous={previousUrl} id={params.id}/>
        </div>
    );
};

export default Page;