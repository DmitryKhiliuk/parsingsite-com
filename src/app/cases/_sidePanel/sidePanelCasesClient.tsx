'use client'
import React, { useEffect, useState } from 'react';
import styles from './sidePanel.module.sass';
import { CASES } from '@/const/routes';
import { Accordion, AccordionTab } from 'primereact/accordion';
import { Htag } from '@/components/Htag';
import { LinkComp } from '@/app/blog/_sidePanel/linkComp';
import { Loader } from '@/components/loader/loader';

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

interface CasesData {
    categories: Category[];
}

export const SidePanelCasesClient = () => {
    const [data, setData] = useState<CasesData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let isMounted = true;

        // Проверяем sessionStorage для кэша
        const cachedData = sessionStorage.getItem('casesData');
        const cachedTimestamp = sessionStorage.getItem('casesDataTimestamp');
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
                sessionStorage.removeItem('casesData');
                sessionStorage.removeItem('casesDataTimestamp');
            }
        }

        // Функция для загрузки с повторными попытками
        const fetchWithRetry = async (retries = 2) => {
            try {
                const res = await fetch('/api/cases', {
                    cache: 'force-cache',
                });

                if (!res.ok) throw new Error(`HTTP ${res.status}`);

                const result = await res.json();

                if (isMounted) {
                    setData(result);
                    setLoading(false);
                    sessionStorage.setItem('casesData', JSON.stringify(result));
                    sessionStorage.setItem('casesDataTimestamp', now.toString());
                }
            } catch (err) {
                if (retries > 0) {
                    await new Promise(resolve => setTimeout(resolve, 1000));
                    return fetchWithRetry(retries - 1);
                }

                console.error('Error loading cases data:', err);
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
        <Accordion className={styles.main} multiple activeIndex={[0]}>
            <AccordionTab
                header={
                    <div className={styles.categoryTitle}>
                        <Htag tag="h7">Категории</Htag>
                    </div>
                }
            >
                <nav className={styles.categoryList}>
                    <div className={styles.item}>
                        <LinkComp name="Все категории" href={`${CASES}/categories/all`} />
                    </div>

                    {data.categories.map((el) => {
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

