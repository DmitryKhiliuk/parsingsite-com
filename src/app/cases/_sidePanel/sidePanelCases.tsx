import React from 'react';
import styles from './sidePanel.module.sass'
import {BLOG, CASES} from "@/const/routes";
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";
import {LinkComp} from "@/app/blog/_sidePanel/linkComp";
import {getDataPageForCases} from "@/requests/cases";


export const SidePanelCases = async () => {

    const data: any = await getDataPageForCases()
    const arr: any = Object.values(data[0].acf.cases)

    const categories: any[] = [];

    arr.forEach((item: any) => {
        const catIndex = categories.findIndex((el) => item.category.slug === el.slug);

        if (catIndex === -1) {
            // Если категории ещё нет — добавляем
            categories.push({...item.category, count: 1});
        } else {
            // Если категория есть — увеличиваем счётчик
            categories[catIndex].count += 1;
        }
    });


    return (
        <>
            <Accordion className={styles.main} multiple activeIndex={[0, 1]}>
                <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                    <nav className={styles.categoryList}>
                        <div className={styles.item}><LinkComp name={'Все категории'}
                                                               href={`${CASES}/categories/all`}/></div>
                        {categories.map((el, index) => {
                            return <div key={index} style={{display: 'flex', justifyContent: "space-between"}}>
                                <div className={styles.item}><LinkComp name={el.name}
                                                                       href={`${CASES}/categories/${el.slug}`}/></div>
                                {el.count}
                            </div>

                        })}
                    </nav>
                </AccordionTab>
            </Accordion>

        </>

    );
};

