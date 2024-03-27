import React from 'react';
import {Metadata} from "next";
import OAuth from "oauth-1.0a";
import crypto from "crypto";
import Link from "next/link";
import {headers, oauth, url} from "@/utils/oauth";








async function getData() {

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
    return (
        <div>
            {products.map((el) => {
                return <Link key={el.id} href={`/catalog/${el.id}`}>{el.name}</Link>
            })}
        </div>
    );
};

export default Catalog;