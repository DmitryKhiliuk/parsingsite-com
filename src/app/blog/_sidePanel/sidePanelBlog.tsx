import React from 'react';
import styles from './sidePanel.module.sass'
import {BLOG} from "@/const/routes";
import {Accordion, AccordionTab} from "primereact/accordion";
import {Htag} from "@/components/Htag";
import {LinkComp} from "@/app/blog/_sidePanel/linkComp";
import {getCategoriesForBlog, getTagsForBlog} from "@/requests/blog/getCategoriesAndTagsForBlog";


export const SidePanelBlog = async () => {
    // Получаем список категорий блога с сервера
    const categories = await getCategoriesForBlog()
    // Получаем список тегов блога с сервера и фильтруем только те, у которых есть посты
    const tagsResp = await getTagsForBlog()
    const tags = tagsResp.filter((el) => el.count !== 0)

    // Вспомогательная функция для получения категорий по списку имён
    const getList = (list: string[]) => {
        const data: any = []
        list.forEach((el) => {
            categories.forEach((item: any) => {
                item.name === el ? data.push(item) : item
            })
        })
        return data
    }
    return (
        <>
            {/* Аккордеон с категориями и тегами блога */}
            <Accordion className={styles.main} multiple activeIndex={[0, 1]}>
                {/* Блок категорий */}
                <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                    <nav className={styles.categoryList}>
                        {/* Ссылка на все категории */}
                        <div className={styles.item}><LinkComp name={'Все категории'}
                                                               href={`${BLOG}/categories/all`}/></div>
                        {/* Список категорий с количеством постов */}
                        {categories.map((el) => {
                            return <div key={el.databaseId} style={{display: 'flex', justifyContent: "space-between"}}>
                                <div className={styles.item}><LinkComp name={el.name}
                                                                       href={`${BLOG}/categories/${el.slug}`}/></div>
                                {el.count}
                            </div>

                        })}
                    </nav>
                </AccordionTab>
                {/* Блок тегов */}
                <AccordionTab style={{marginTop: 40}}
                              header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}>
                    <nav className={styles.tagsList}>
                        {/* Список тегов */}
                        {tags.map((el) => {
                            return <div key={el.databaseId} className={styles.tagsItem}>
                                <LinkComp name={el.name} href={`${BLOG}/tags/${el.slug}`}/>
                            </div>
                        })}
                    </nav>
                </AccordionTab>
            </Accordion>

        </>

    );
};
