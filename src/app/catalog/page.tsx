import React from 'react';
import {Metadata} from "next";
import {oauth} from "@/utils/oauth";
import {HOST} from "@/const/routes";
import Link from "next/link";
import {permanentRedirect} from "next/navigation";
import {ProductCard} from "@/app/catalog/_productCard";


async function getData() {
    const url = `${HOST}/products?per_page=100`;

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



export const metadata:Metadata = {
    title: "parsingsite.ru | Каталог"
}
const Catalog = async () => {
    const products = await getData()



    permanentRedirect(`/catalog/categories/all`)
    return (
        <div>
            {products.map((el) => {
               // return <ProductCard key={el.id} image={el.images[0]}/>
            })}
        </div>
    );
};

export default Catalog;