import React from 'react';
import styles from './sidePanel.module.sass'
import {HOST} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import {companyBase, marketPlaces, menuList} from "@/data/catalogSideSection";
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";
import {italic} from "next/dist/lib/picocolors";


async function getData() {
    const url = `${HOST}/products/categories?per_page=100`;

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
    const categories = await getData()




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
        <nav className={styles.main}>
            <Link href={'/catalog/'}>Все категории</Link>
            {data.map((el) => {
                if (el.name === 'Базы компаний' || el.name === 'Маркетплейсы') {
                    return <Accordion key={el.id}>
                        <AccordionTab header={<Link href={`${el.id}`}>{el.name}</Link>}>
                            <ol className={styles.subMenu}>
                                {(el.name === 'Базы компаний' ? dataCompanyBase : dataMarketPlaces).map((item) => {
                                    return <li key={item.id}><Link href={`${item.id}`}>{item.name}</Link></li>
                                })}
                            </ol>
                        </AccordionTab>
                    </Accordion>
                } else {
                    return <div key={el.id} style={{display: 'flex'}}>
                        <Link className={styles.item} href={`${el.id}`}>{el.name}</Link>
                        {el.count}
                    </div>
                }

            })}
        </nav>
    );
};

