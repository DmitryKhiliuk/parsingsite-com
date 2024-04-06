import React from 'react';
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from './desc.module.sass'

interface DescPropsType {
    params: {
        id: string
    }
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

const Desc = async ({params: {id}}:DescPropsType) => {

    const product = await getProduct(id)

    const htmlText = <div dangerouslySetInnerHTML={{ __html: product.description }}/>

    return (
        <article className={styles.text}>
            {htmlText}
        </article>
    );
};

export default Desc;