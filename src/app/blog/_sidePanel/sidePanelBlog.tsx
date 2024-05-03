import React from 'react';
import styles from './sidePanel.module.sass'
import {BLOG, CATALOG, HOST, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {companyBase, marketPlaces, menuList} from "@/data/catalogSideSection";
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";
import {LinkComp} from "@/app/catalogSearch/sidePanel/linkComp";


async function getCategories() {
    const url = `${WP}/categories?hide_empty=true&per_page=100`;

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
    const url = `${WP}/tags?hide_empty=true&per_page=100`;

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

export const SidePanelBlog = async () => {
    const categories = await getCategories()
    const tagsResp = await getTags()
    const tags = tagsResp.filter((el) => el.count !== 0)


    const getList = (list: string[]) => {
        const data: any = []
        list.forEach((el) => {
            categories.forEach((item: any) => {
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
            <Accordion className={styles.main} multiple activeIndex={[0, 1]}>
                <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                    <nav className={styles.categoryList}>
                        <div className={styles.item}><LinkComp name={'Все категории'}
                                                               href={`${BLOG}/categories/all`}/></div>
                        {categories.map((el) => {
                            return <div key={el.id} style={{display: 'flex', justifyContent: "space-between"}}>
                                <div className={styles.item}><LinkComp name={el.name}
                                                                       href={`${BLOG}/categories/${el.id}`}/></div>
                                {el.count}
                            </div>

                        })}
                    </nav>
                </AccordionTab>
                <AccordionTab style={{marginTop: 40}}
                              header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}>
                    <nav className={styles.tagsList}>
                        {tags.map((el) => {
                            return <div key={el.id} className={styles.tagsItem}>
                                <LinkComp name={el.name} href={`${BLOG}/tags/${el.id}`}/>
                            </div>
                        })}
                    </nav>
                </AccordionTab>
            </Accordion>

        </>

    );
};

