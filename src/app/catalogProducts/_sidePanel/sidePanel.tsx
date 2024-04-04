import React, {Suspense} from 'react';
import styles from './sidePanel.module.sass'
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";
import {MoreButton} from "@/app/catalogProducts/_sidePanel/moreButton/moreButton";
import {SideTags} from "@/app/catalogProducts/_sidePanel/sideTags";
import {SideCategories} from "@/app/catalogProducts/_sidePanel/sideCategories";
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";

async function getCategories() {
    const url = `${HOST}/products/categories?hide_empty=true&per_page=100`;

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

async function getTags() {
    const url = `${HOST}/products/tags?hide_empty=true&per_page=100`;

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

export const SidePanel = async () => {

    const categories = await getCategories()
    const tags = await getTags()

    return (
        <>
            <Accordion className={styles.main} multiple activeIndex={[0,1]}>
                <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                    <SideCategories categories={categories}/>
                    <MoreButton type={'categories'}/>
                </AccordionTab>
                <AccordionTab style={{marginTop: 40}}
                              header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}>
                    <SideTags tags={tags}/>
                    <MoreButton type={'tags'}/>
                </AccordionTab>
            </Accordion>

        </>
    );
};

