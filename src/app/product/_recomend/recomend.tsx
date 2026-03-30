'use client'

import {useEffect, useState} from 'react';
import {URL} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from './recomend.module.sass';
import {Htag} from "@/components/Htag";
import {CarouselComponent} from "@/components/carouselComponent";
import {ProductCard} from "@/components/productCard";

interface RecomendProps {
    id: string;
    related: number[];
    unsell: number[];
}

async function getProducts(id) {

    const url = `${URL}/graphql`

    const query = `query ProductsForCategories {
          products( where: {include: [${id}], status: "publish", categoryNotIn: "avtokatalog",orderby: {field: MENU_ORDER, order: ASC}}, first: 4,) {
            nodes {
              name
              databaseId
              shortDescription(format: RENDERED)
              slug
              menuOrder
              image {
                 sourceUrl
              }
            }
            pageInfo {
                hasNextPage
                endCursor
            }
          }
        }`
    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
            query
        }),
    })

    const res = await response.json();

    return res.data?.products.nodes;
}

export const Recomend = ({id, related, unsell}: RecomendProps) => {
    const [data, setData] = useState<{ sameProducts: any[], recProducts: any[] } | null>(null);
    const [loading, setLoading] = useState(true);
    console.log(data)
    useEffect(() => {
        Promise.all([getProducts(related), getProducts(unsell)])
            .then(([sameProducts, recProducts]) => {
                setData({sameProducts, recProducts});
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className={styles.bottomSection}>Загрузка рекомендаций...</div>;
    if (!data) return null;

    return (
        <div>
            {/* Заголовок для блока рекомендуемых товаров */}
            <div className={styles.title}><Htag tag={'h2'}>Ещё парсеры в нашем портфолио</Htag></div>
            {/* Блок рекомендуемых товаров для десктопа */}
            <div className={styles.products}>
                {data.recProducts.map((el, index) => {
                    // Проверяем наличие изображения и выводим карточку товара
                    if (el.image?.sourceUrl) {
                        return <ProductCard key={el.databaseId}
                                                    id={el.databaseId}
                                                    image={el.image?.sourceUrl ? el.image?.sourceUrl : '/product-default.png'}
                                                    title={el.name}
                                                    slug={el.slug}
                                                    desc={el.shortDescription}
                                                    type={'categories'}
                        />
                    }
                })}
            </div>
            {/* Блок рекомендуемых товаров для мобильных устройств (карусель) */}
            <div className={styles.mobile}>
                <CarouselComponent data={data.recProducts} comp={'productCard'}/>
            </div>
            {/* Заголовок для блока похожих товаров */}
            <div className={styles.title}><Htag tag={'h2'}>Узнайте больше про другие наши парсеры</Htag></div>
            {/* Блок похожих товаров для десктопа */}
            <div className={styles.products}>
                {data.sameProducts.map((el, index) => {
                    // Проверяем наличие изображения и выводим карточку товара
                    if (el.image.sourceUrl) {
                        return <ProductCard key={el.databaseId}
                                                    id={el.databaseId}
                                                    image={el.image?.sourceUrl ? el.image?.sourceUrl : '/product-default.png'}
                                                    title={el.name}
                                                    slug={el.slug}
                                                    desc={el.shortDescription}
                                                    type={'categories'}
                        />
                    }

                })}
            </div>
            {/* Блок похожих товаров для мобильных устройств (карусель) */}
            <div className={styles.mobile}>
                <CarouselComponent data={data.sameProducts} comp={'productCard'}/>
            </div>
        </div>

    );
};
