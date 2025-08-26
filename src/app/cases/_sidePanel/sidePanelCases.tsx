import React from 'react';
import styles from './sidePanel.module.sass';
import { CASES } from '@/const/routes';
import { Accordion, AccordionTab } from 'primereact/accordion';
import { Htag } from '@/components/Htag';
import { LinkComp } from '@/app/blog/_sidePanel/linkComp';
import { getDataPageForCases } from '@/requests/cases';

interface SubCategory {
    name: string;
    slug: string;
    count: number;
}

interface Category {
    name: string;
    slug: string;
    count: number;
    subCategories: SubCategory[];
}

export const SidePanelCases = async () => {
    // Получаем данные
    const data: any = await getDataPageForCases();
    const arr: any[] = Object.values(data[0].acf.cases);

    // Строим карту категорий
    const categoryMap = new Map<
        string,
        { count: number; name: string; slug: string; subMap: Map<string, SubCategory> }
    >();

    for (const item of arr) {
        const category = item.category;
        const subCategory = category?.subCategory; // Вложенная подкатегория

        // Ищем категорию
        let cat = categoryMap.get(category.slug);

        if (!cat) {
            // Если категории ещё нет в Map — создаём новую
            cat = {
                name: category.name,
                slug: category.slug,
                count: 0,
                subMap: new Map<string, SubCategory>()
            };
            categoryMap.set(category.slug, cat);
        }

        // Увеличиваем счётчик категории
        cat.count++;

        // Если есть валидная подкатегория — добавляем её в Map
        if (subCategory?.slug && subCategory?.name) {
            let subCat = cat.subMap.get(subCategory.slug);

            if (!subCat) {
                // Если подкатегории ещё нет — создаём новую
                subCat = {
                    name: subCategory.name,
                    slug: subCategory.slug,
                    count: 0
                };
                cat.subMap.set(subCategory.slug, subCat);
            }

            // Увеличиваем счётчик подкатегории
            subCat.count++;
        }
    }

    // Преобразуем Map категорий в массив для рендера
    const categories: Category[] = Array.from(categoryMap.values()).map((cat) => ({
        name: cat.name,
        slug: cat.slug,
        count: cat.count,
        subCategories: Array.from(cat.subMap.values())
    }));

    // Рендерим аккордеон с категориями и подкатегориями
    return (
        <Accordion className={styles.main} multiple activeIndex={[0]}>
            <AccordionTab
                header={
                    <div className={styles.categoryTitle}>
                        <Htag tag="h7">Категории</Htag>
                    </div>
                }
            >
                <nav className={styles.categoryList}>
                    {/* Ссылка на все категории */}
                    <div className={styles.item}>
                        <LinkComp name="Все категории" href={`${CASES}/categories/all`} />
                    </div>

                    {categories.map((el) => {
                        // Если есть подкатегории — аккордеон
                        if (el.subCategories.length > 0) {
                            return (
                                <Accordion key={el.slug}>
                                    <AccordionTab
                                        header={
                                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <div className={styles.item}>
                                                    <LinkComp
                                                        name={el.name}
                                                        href={`${CASES}/categories/${el.slug}`}
                                                    />
                                                </div>
                                                <div className={styles.item} style={{ marginRight: 20 }}>
                                                    {el.count}
                                                </div>
                                            </div>
                                        }
                                    >
                                        <ol className={styles.subMenu}>
                                            {el.subCategories.map((sub) => (
                                                <li
                                                    key={sub.slug}
                                                    style={{ display: 'flex', justifyContent: 'space-between' }}
                                                >
                                                    <div className={styles.subItem}>
                                                        <LinkComp
                                                            name={sub.name}
                                                            href={`${CASES}/categories/${el.slug}/${sub.slug}`}
                                                        />
                                                    </div>
                                                    {sub.count}
                                                </li>
                                            ))}
                                        </ol>
                                    </AccordionTab>
                                </Accordion>
                            );
                        }

                        // Если подкатегорий нет — обычный пункт
                        return (
                            <div
                                key={el.slug}
                                style={{ display: 'flex', justifyContent: 'space-between' }}
                            >
                                <div className={styles.item}>
                                    <LinkComp name={el.name} href={`${CASES}/categories/${el.slug}`} />
                                </div>
                                {el.count}
                            </div>
                        );
                    })}
                </nav>
            </AccordionTab>
        </Accordion>
    );
};
