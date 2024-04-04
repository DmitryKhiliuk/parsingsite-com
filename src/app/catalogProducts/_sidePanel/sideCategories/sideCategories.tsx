import React from 'react';
import styles from './sideCategories.module.sass';
import {LinkComp} from "@/app/catalog/sidePanel/linkComp";
import {CATALOG} from "@/const/routes";
import {Accordion, AccordionTab} from "primereact/accordion";
import {companyBase, marketPlaces, menuList} from "@/data/catalogSideSection";

interface SideCategoriesPropsType {
    categories: any
}


export const SideCategories = ({categories}:SideCategoriesPropsType) => {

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
    );
};

