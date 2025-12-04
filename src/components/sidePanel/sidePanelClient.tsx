'use client'
import React from 'react';
import styles from './sidePanel.module.sass';
import { CATALOG, CATEGORY, TAG } from "@/const/routes";
import { menuList } from "@/data/catalogSideSection";
import { Accordion, AccordionTab } from "primereact/accordion";
import { Htag } from "@/components/Htag";
import { LinkComp } from "@/components/sidePanel/linkComp";
import { Loader } from "@/components/loader/loader";
import { useCatalogData } from "@/hooks/useCatalogData";

export const SidePanelClient = () => {
    const { data, loading, error } = useCatalogData();

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '30vh 0', width: 330 }}>
                <Loader />
            </div>
        );
    }

    if (error || !data) {
        return <Htag tag={'h6'}>Ошибка загрузки данных</Htag>;
    }

    // Сортировка категорий
    const sortedCategories = [...data.categories].sort((a, b) => {
        const indexA = menuList.indexOf(a.name);
        const indexB = menuList.indexOf(b.name);
        return indexA - indexB;
    });

    return (
        <Accordion className={styles.main} multiple activeIndex={[0, 1]}>
            <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                {sortedCategories.length ? (
                    <nav className={styles.categoryList}>
                        <div className={styles.item}>
                            <LinkComp name={'Все категории'} href={CATALOG} />
                        </div>
                        {sortedCategories.map((el) => {
                            return (
                                <div key={el.databaseId} style={{ display: 'flex', justifyContent: "space-between" }}>
                                    <div className={styles.item}>
                                        <LinkComp name={el.name.split(':')[0]} href={`${CATEGORY}/${el.slug}`} />
                                    </div>
                                    {el.count}
                                </div>
                            );
                        })}
                    </nav>
                ) : (
                    <Htag tag={'h6'}>Нет категорий</Htag>
                )}
            </AccordionTab>
            <AccordionTab
                style={{ marginTop: 40 }}
                header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}
            >
                {data.tags.length ? (
                    <nav className={styles.tagsList}>
                        {data.tags.map((el) => {
                            return (
                                <div key={el.databaseId} className={styles.tagsItem}>
                                    <LinkComp name={el.name} href={`${TAG}/${el.slug}`} />
                                </div>
                            );
                        })}
                    </nav>
                ) : (
                    <Htag tag={'h6'}>Нет меток</Htag>
                )}
            </AccordionTab>
        </Accordion>
    );
};

