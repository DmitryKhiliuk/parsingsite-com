import React from 'react';
import {CATALOG, HOST, MAIN} from "@/const/routes";
import {oauth} from "@/utils/oauth";

interface ProductPagePropsType {
    id: string
}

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

export const ProductPage = async ({id}:ProductPagePropsType) => {

    const product = await getProduct(id)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Каталог', url: CATALOG},
        {label: product.name, url: ''},
    ]

    return (
        <div>
            {product.name}
        </div>
    );
};

