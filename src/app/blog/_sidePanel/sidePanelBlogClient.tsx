'use client'
import React, { useEffect, useState } from 'react';
import styles from './sidePanel.module.sass';
import { BLOG } from "@/const/routes";
import { Accordion, AccordionTab } from "primereact/accordion";
import { Htag } from "@/components/Htag";
import { LinkComp } from "@/app/blog/_sidePanel/linkComp";
import { Loader } from "@/components/loader/loader";

interface Category {
    databaseId: number;
    name: string;
    count: number;
    slug: string;
}

interface Tag {
    databaseId: number;
    name: string;
    count: number;
    slug: string;
}

interface BlogData {
    categories: Category[];
    tags: Tag[];
}

export const SidePanelBlogClient = () => {
    const [data, setData] = useState<BlogData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        // Проверяем sessionStorage для кэша
        const cachedData = sessionStorage.getItem('blogData');
        const cachedTimestamp = sessionStorage.getItem('blogDataTimestamp');
        const now = Date.now();
        const CACHE_DURATION = 5 * 60 * 1000; // 5 минут

        if (cachedData && cachedTimestamp && (now - parseInt(cachedTimestamp)) < CACHE_DURATION) {
            try {
                const parsedData = JSON.parse(cachedData);
                if (isMounted) {
                    setData(parsedData);
                    setLoading(false);
                }
                return;
            } catch (e) {
                sessionStorage.removeItem('blogData');
                sessionStorage.removeItem('blogDataTimestamp');
            }
        }

        // Функция для загрузки с повторными попытками
        const fetchWithRetry = async (retries = 2) => {
            try {
                const res = await fetch('/api/blog', {
                    cache: 'force-cache',
                });

                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                const result = await res.json();

                if (isMounted) {
                    setData(result);
                    setLoading(false);
                    sessionStorage.setItem('blogData', JSON.stringify(result));
                    sessionStorage.setItem('blogDataTimestamp', now.toString());
                }
            } catch (err) {
                if (retries > 0) {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    return fetchWithRetry(retries - 1);
                }

                console.error('Error loading blog data:', err);
                if (isMounted) {
                    setError('Не удалось загрузить данные');
                    setLoading(false);
                }
            }
        };

        fetchWithRetry();

        return () => {
            isMounted = false;
        };
    }, []);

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

    return (
        <Accordion className={styles.main} multiple activeIndex={[0, 1]}>
            <AccordionTab header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Категории</Htag></div>}>
                <nav className={styles.categoryList}>
                    <div className={styles.item}>
                        <LinkComp name={'Все категории'} href={`${BLOG}/categories/all`} />
                    </div>
                    {data.categories.map((el) => {
                        return (
                            <div key={el.databaseId} style={{ display: 'flex', justifyContent: "space-between" }}>
                                <div className={styles.item}>
                                    <LinkComp name={el.name} href={`${BLOG}/categories/${el.slug}`} />
                                </div>
                                {el.count}
                            </div>
                        );
                    })}
                </nav>
            </AccordionTab>
            <AccordionTab
                style={{ marginTop: 40 }}
                header={<div className={styles.categoryTitle}><Htag tag={'h7'}>Метки</Htag></div>}
            >
                <nav className={styles.tagsList}>
                    {data.tags.map((el) => {
                        return (
                            <div key={el.databaseId} className={styles.tagsItem}>
                                <LinkComp name={el.name} href={`${BLOG}/tags/${el.slug}`} />
                            </div>
                        );
                    })}
                </nav>
            </AccordionTab>
        </Accordion>
    );
};

