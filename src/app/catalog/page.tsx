import React from 'react';
import {Metadata} from "next";
import {oauth} from "@/utils/oauth";
import {CATALOG, HOST, MAIN} from "@/const/routes";
import Link from "next/link";
import {permanentRedirect} from "next/navigation";
import {ProductCard} from "@/app/catalog/_productCard";
import styles from "@/app/catalog/catalog.module.sass";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {SidePanel} from "@/app/catalog/sidePanel";
import {OrderParser} from "@/app/_orderParser";
import {Content} from "next/dist/compiled/@next/font/dist/google";
import {ContentCatalog} from "@/app/catalog/_contentCatalog/contentCatalog";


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

const crumbs: CrumbsType[] = [
    {label: 'Главная', url: MAIN},
    {label: 'Каталог', url: CATALOG},
]

const Catalog = async ({
                           searchParams
                       }:{
    searchParams?: any
}) => {
    const sideParamsTags = await searchParams.sideTags
    const sideParamsCategories = await searchParams.sideCategories

    //permanentRedirect(`/catalog/categories/all`)
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>Каталог</Htag></div>
                <div className={styles.content}>
                    <SidePanel queryTags={sideParamsTags ? sideParamsTags : 'per_page=25'}
                               queryCategory={sideParamsCategories ? sideParamsCategories : 'per_page=10'}
                                />
                    <ContentCatalog/>
                </div>
            </div>
            <OrderParser/>
        </div>
    );
};

export default Catalog;