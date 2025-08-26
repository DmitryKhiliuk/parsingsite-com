import React from 'react';
import styles from './sidePanel.module.sass'
import {CATALOG, CATEGORY, TAG, URL} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {companyBase, marketPlaces, menuList} from "@/data/catalogSideSection";
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";
import {LinkComp} from "@/components/sidePanel/linkComp";



async function getCategories() {
    //const url = `${HOST}/products/categories?hide_empty=true&per_page=100`;
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {

        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query: `query ProductsCategories {
                productCategories(where: {hideEmpty: true}, first: 100) {
                    nodes {
                        databaseId
                        name
                        count
                        slug
                    }
                }
            }`
        }),
    })
    const res = await response.json();

    return res.data.productCategories.nodes;
}

async function getTags() {
    //const url = `${HOST}/products/tags?per_page=100`;
    const url = `${URL}/graphql`;

    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {

        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"

        },
        method: "POST",
        body: JSON.stringify({
            query: `query ProductsTags {
                  productTags(first: 100, where: {hideEmpty: true}) {
                    nodes {
                      name
                      databaseId
                      count
                      slug
                    }
                  }
                }`
        }),
    })
    const res = await response.json();

    return res.data.productTags.nodes;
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

    categories.sort((a, b) => {
        const indexA = menuList.indexOf(a.name);
        const indexB = menuList.indexOf(b.name);
        return indexA - indexB; // Сравнение индексов в menuList
    });

    const data = categories

    const dataCompanyBase = getList(companyBase)
    const dataMarketPlaces = getList(marketPlaces)


    return (
        <>
            <Accordion className={styles.main} multiple activeIndex={[0,1]}>
                <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                    {categories.length?<nav className={styles.categoryList}>
                        <div className={styles.item}><LinkComp name={'Все категории'} href={CATALOG}/></div>
                        {data.map((el) => {
                            /*
                            Если элемент — "Базы компаний", то отображаем аккордеон с подменю.
                            В противном случае — обычный пункт меню с количеством.
                            */
                            /*if (el.name === 'Базы компаний') {
                                return <Accordion key={el.databaseId}>
                                    <AccordionTab header={<div  style={{display: 'flex', justifyContent: "space-between"}}>
                                        <div className={styles.item}><LinkComp name={el.name} href={`${CATEGORY}/${el.slug}`}/></div>
                                        {/!*<div className={styles.item} style={{marginRight: 20}}>{el.count}</div>*!/}
                                    </div>}>
                                        <ol className={styles.subMenu}>
                                        {dataCompanyBase.map((item) => {
                                                return <li  key={item.databaseId} style={{display: 'flex', justifyContent: "space-between"}}>
                                                    <div className={styles.subItem}><LinkComp name={item.name} href={`${CATEGORY}/${item.slug}`}/></div>
                                                    {item.count}
                                                </li>
                                            })}
                                        </ol>
                                    </AccordionTab>
                                </Accordion>
                            } else {*/
                            // Обычный пункт меню с количеством
                                return <div key={el.databaseId} style={{display: 'flex', justifyContent: "space-between"}}>
                                    <div className={styles.item}><LinkComp name={el.name} href={`${CATEGORY}/${el.slug}`}/></div>
                                    {el.count}
                                </div>
                           /* }*/
                        })}
                    </nav>:<Htag tag={'h6'}>404</Htag>}
                {/* Аккордеон с метками */}
                </AccordionTab>
                <AccordionTab style={{marginTop: 40}} header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}>
                    {categories.length?<nav className={styles.tagsList}>
                        {/* Перебор меток и отображение каждой как ссылки */}
                        {tags.map((el) => {
                            return <div key={el.databaseId} className={styles.tagsItem}>
                                <LinkComp name={el.name} href={`${TAG}/${el.slug}`}/>
                            </div>
                            //return <Link className={styles.tagsItem} key={el.id} href={`${CATALOG}/tags/${el.id}`}>{el.name}</Link>
                        })}
                    </nav>:<Htag tag={'h6'}>404</Htag>}
                </AccordionTab>
            </Accordion>

        </>

    );
};
