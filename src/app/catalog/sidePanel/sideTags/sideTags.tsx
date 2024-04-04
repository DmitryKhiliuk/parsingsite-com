import React from 'react';
import styles from './sideTags.module.sass'
import {LinkComp} from "@/app/catalog/sidePanel/linkComp";
import {CATALOG, HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";

interface SideTagsPropsType {
    queryTags: string
}

async function getTags(query: string) {
    const url = `${HOST}/products/tags?hide_empty=true&${query}`;

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-store',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    return response.json()
}

export const SideTags = async ({queryTags}: SideTagsPropsType) => {

    const tags = await getTags(queryTags)

    return (
        <nav className={styles.tagsList} id={'tags'}>
            {tags.map((el) => {
                return <div key={el.id} className={styles.tagsItem}>
                    <LinkComp name={el.name} href={`${CATALOG}/tags/${el.id}`}/>
                </div>
            })}
        </nav>
    );
};

