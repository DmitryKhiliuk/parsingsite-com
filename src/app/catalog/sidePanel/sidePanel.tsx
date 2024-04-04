import React, {Suspense} from 'react';
import styles from './sidePanel.module.sass'
import {CATALOG, HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {companyBase, marketPlaces, menuList} from "@/data/catalogSideSection";
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";
import {LinkComp} from "@/app/catalog/sidePanel/linkComp";
import {SideTags} from "@/app/catalog/sidePanel/sideTags";
import {MoreButton} from "@/app/catalog/sidePanel/moreButton/moreButton";


interface SidePanelPropsType {
    queryTags: string
    queryCategory: string
}

async function getCategories(queryCategory:string) {
    const url = `${HOST}/products/categories?hide_empty=true&${queryCategory}`;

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



export const SidePanel = async ({queryTags, queryCategory}: SidePanelPropsType) => {



    const categories = await getCategories(queryCategory)



    const getList = (list: string[]) => {
        const data:any = []
        list.forEach((el) => {
            categories.forEach((item:any) => {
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
                    <Suspense>
                        <nav className={styles.categoryList}>
                            <div><LinkComp name={'Все категории'} href={`${CATALOG}/categories/all`}/></div>
                            {data.map((el) => {
                                if (el.name === 'Базы компаний' || el.name === 'Маркетплейсы') {
                                    return <Accordion key={el.id}>
                                        <AccordionTab
                                            header={<div style={{display: 'flex', justifyContent: "space-between"}}>
                                                <div className={styles.item}><LinkComp name={el.name}
                                                                                       href={`${CATALOG}/categories/${el.id}`}/>
                                                </div>
                                                <div className={styles.item} style={{marginRight: 20}}>{el.count}</div>
                                            </div>}>
                                            <ol className={styles.subMenu}>
                                                {(el.name === 'Базы компаний' ? dataCompanyBase : dataMarketPlaces).map((item) => {
                                                    return <li key={item.id} style={{
                                                        display: 'flex',
                                                        justifyContent: "space-between"
                                                    }}>
                                                        <div className={styles.subItem}><LinkComp name={item.name}
                                                                                                  href={`${CATALOG}/categories/${item.id}`}/>
                                                        </div>
                                                        {item.count}
                                                    </li>
                                                })}
                                            </ol>
                                        </AccordionTab>
                                    </Accordion>
                                } else {
                                    return <div key={el.id} style={{display: 'flex', justifyContent: "space-between"}}>
                                        <div className={styles.item}><LinkComp name={el.name}
                                                                               href={`${CATALOG}/categories/${el.id}`}/>
                                        </div>
                                        {el.count}
                                    </div>
                                }
                            })}
                        </nav>
                    </Suspense>
                    <MoreButton type={'categories'}/>
                </AccordionTab>
                <AccordionTab style={{marginTop: 40}}
                              header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}>
                    <SideTags queryTags={queryTags}/>
                    <MoreButton type={'tags'}/>
                </AccordionTab>
            </Accordion>

        </>

    );
};

