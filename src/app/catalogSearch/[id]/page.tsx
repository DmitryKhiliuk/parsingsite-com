import React from 'react';
import {ProductPage} from "@/app/catalogSearch/_productPage";
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import type {Metadata} from "next";

async function getProduct(id) {

    const url = `${HOST}/products/${id}`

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

export async function generateMetadata({ params, searchParams }: {params: {id: string}, searchParams: {type:string, category: string, categoryId: string}}): Promise<Metadata> {
    const blog = await getProduct(params.id)
    return {
        title: blog.yoast_head_json.title,
        description: blog.yoast_head_json.description
    }
}


const Page = ({params, searchParams}:{params: {id: string}, searchParams: {type:string, category: string, categoryId: string}}) => {

    return (
        <div>
            <ProductPage id={params.id} type={searchParams.type} category={searchParams.category} categoryId={searchParams.categoryId}/>
        </div>
    );
};

export default Page;