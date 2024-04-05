import React from 'react';
import styles from './sideCategories.module.sass';

import {CATALOG} from "@/const/routes";
import {Accordion, AccordionTab} from "primereact/accordion";
import {companyBase, marketPlaces, menuList} from "@/data/catalogSideSection";
import {MoreButton} from "@/app/catalogProducts/_sidePanel/moreButton/moreButton";
import Link from "next/link";
import {LinkComp} from "@/app/catalogProducts/_sidePanel/linkComp";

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
            <Link  href={CATALOG}><LinkComp name={'Все категории'} type={'category'}/></Link>
            {/*<Link href={CATALOG} style={}>Все категории</Link>*/}
            {data.map((el) => {
                if (el.name === 'Базы компаний' || el.name === 'Маркетплейсы') {
                    return <Accordion key={el.id}>
                        <AccordionTab
                            header={<div style={{display: 'flex', justifyContent: "space-between"}}>
                                <div className={styles.item}><LinkComp name={el.name}
                                                                       type={'category'}
                                                                       id={el.id}
                                                                       href={`${CATALOG}`}/>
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
                                                                                  type={'category'}
                                                                                  id={item.id}
                                                                                  href={`${CATALOG}`}/>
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
                                                               type={'category'}
                                                               id={el.id}
                                                               href={`${CATALOG}`}/>
                        </div>
                        {el.count}
                    </div>
                }
            })}
            {/*<MoreButton type={'categories'}/>*/}
        </nav>
    );
};

