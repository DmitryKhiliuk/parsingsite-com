import React from 'react';
import styles from './sidePanel.module.sass'
import {CATALOG, HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {companyBase, marketPlaces, menuList} from "@/data/catalogSideSection";
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";

import Link from "next/link";
import {LinkComp} from "@/app/catalogSearch/sidePanel/linkComp";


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
    const url = `${HOST}/products/tags?per_page=100`;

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

export const SidePanel = async () => {
    const categories = await getCategories()
    const tagsResp = await getTags()
    const tags = tagsResp.length ? tagsResp.filter((el) => el.count !== 0) : []


    const getList = (list: string[]) => {
        const data:any = []
        list.forEach((el) => {
            categories.length && categories.forEach((item:any) => {
                item.name === el ? data.push(item) : item
            })
        })
        return data
    }

    const data = getList(menuList)
    const dataCompanyBase = getList(companyBase)
    const dataMarketPlaces = getList(marketPlaces)


    return (
        <>
            <Accordion className={styles.main} multiple activeIndex={[0,1]}>
                <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                    {categories.length?<nav className={styles.categoryList}>
                        <div className={styles.item}><LinkComp name={'Все категории'} href={`${CATALOG}/categories/all`}/></div>
                        {data.map((el) => {
                            if (el.name === 'Базы компаний' || el.name === 'Маркетплейсы') {
                                return <Accordion key={el.id}>
                                    <AccordionTab header={<div  style={{display: 'flex', justifyContent: "space-between"}}>
                                        <div className={styles.item}><LinkComp name={el.name} href={`${CATALOG}/categories/${el.id}`}/></div>
                                        <div className={styles.item} style={{marginRight: 20}}>{el.count}</div>
                                    </div>}>
                                        <ol className={styles.subMenu}>
                                        {(el.name === 'Базы компаний' ? dataCompanyBase : dataMarketPlaces).map((item) => {
                                                return <li  key={item.id} style={{display: 'flex', justifyContent: "space-between"}}>
                                                    <div className={styles.subItem}><LinkComp name={item.name} href={`${CATALOG}/categories/${item.id}`}/></div>
                                                    {item.count}
                                                </li>
                                            })}
                                        </ol>
                                    </AccordionTab>
                                </Accordion>
                            } else {
                                return <div key={el.id} style={{display: 'flex', justifyContent: "space-between"}}>
                                    <div className={styles.item}><LinkComp name={el.name} href={`${CATALOG}/categories/${el.id}`}/></div>
                                    {el.count}
                                </div>
                            }
                        })}
                    </nav>:<Htag tag={'h6'}>404</Htag>}
                </AccordionTab>
                <AccordionTab style={{marginTop: 40}} header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}>
                    {categories.length?<nav className={styles.tagsList}>
                        {tags.map((el) => {
                            return <div key={el.id} className={styles.tagsItem}>
                                <LinkComp name={el.name} href={`${CATALOG}/tags/${el.id}`}/>
                            </div>
                            //return <Link className={styles.tagsItem} key={el.id} href={`${CATALOG}/tags/${el.id}`}>{el.name}</Link>
                        })}
                    </nav>:<Htag tag={'h6'}>404</Htag>}
                </AccordionTab>
            </Accordion>

        </>

    );
};

