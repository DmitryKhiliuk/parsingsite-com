import React from 'react';
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";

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

const ProductPage = async ({params}: {params: {id: string}}) => {

    const product = await getProduct(params.id)

    return (

        <div>
            {product.name}
        </div>
    );
};

export default ProductPage;