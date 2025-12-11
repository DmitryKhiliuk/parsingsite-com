'use client'

import React, {useEffect, useMemo, useState} from 'react';
import {useProducts} from '../../hooks/useProducts';
import {ProductCard} from '../productCard';
import {Skeleton} from 'primereact/skeleton';
import Slider from 'react-slick';
import styles from './productsInBlog.module.sass';
import {Htag} from "../Htag";
import {ButtonComponent} from "../button";
import Link from "next/link";
import {CATALOG} from "../../const/routes";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export const ProductsInBlog = () => {
    const [isMobile, setIsMobile] = useState(false);

    // определяем мобильный режим по ширине окна
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth <= 1280);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    const randomPage = useMemo(
        () => (Math.random() < 0.5 ? '1' : '2'),
        []
    );

    const getSkeletons = (count: number) => {
        const items = Array(count).fill(null);
        return items.map((_, index) => (
            <Skeleton key={index} height="387px" width="330px"/>
        ));
    };

    const {products} = useProducts(randomPage);

    const content = products && products.length
        ? products.filter((el: any) => el?.images?.[0]?.src)
        : [];

    // настройки карусели для мобильной версии
    const mobileSliderSettings = {
        dots: false,
        arrows: false,
        infinite: true,
        speed: 400,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000, // каждые 5 сек
        pauseOnHover: true,
        pauseOnFocus: true,
        swipeToSlide: true,
    };

    if (isMobile) {
        // мобильная версия: сдвиг на 1 блок каждые 5 сек
        return (
            <>
                <div className={styles.title}>
                    <div className="pi pi-question-circle" style={{fontSize: 24,}}></div>
                    <Htag tag={'h7'}>Кстати, мы разрабатываем парсеры на заказ. Например:</Htag>
                </div>
                <div className={styles.wrapper}>
                    <Slider
                        className={styles.mobileSlider}
                        {...mobileSliderSettings}
                    >
                        {content.length
                            ? content.map((el: any) => (
                                <div className={styles.mobileSlide} key={el.databaseId}>
                                    <ProductCard
                                        id={el.databaseId}
                                        image={el.images[0].src || '/product-default.png'}
                                        title={el.name}
                                        slug={el.slug}
                                        desc={el.short_description}
                                        type={'categories'}
                                    />
                                </div>
                            ))
                            : getSkeletons(9)}
                    </Slider>
                </div>
            </>
        );
    }

    // десктоп: старая бегущая строка
    return (
        <>
            <div className={styles.title}>
                <div className="pi pi-question-circle" style={{fontSize: 36,}}></div>
                <Htag tag={'h5'}>Кстати, мы разрабатываем парсеры на заказ. Например:</Htag>
            </div>
            <div className={styles.wrapper}>
                <div className={styles.marquee}>
                    <div className={styles.marqueeInner}>
                        {content.length
                            ? content.map((el: any) => (
                                <div className={styles.item} key={el.databaseId}>
                                    <ProductCard
                                        id={el.databaseId}
                                        image={el.images[0].src || '/product-default.png'}
                                        title={el.name}
                                        slug={el.slug}
                                        desc={el.short_description}
                                        type={'categories'}
                                    />
                                </div>
                            ))
                            : getSkeletons(9)}

                        {content.length
                            ? content.map((el: any, idx: number) => (
                                <div
                                    className={styles.item}
                                    key={`dup-${el.databaseId}-${idx}`}
                                >
                                    <ProductCard
                                        id={el.databaseId}
                                        image={el.images[0].src || '/product-default.png'}
                                        title={el.name}
                                        slug={el.slug}
                                        desc={el.short_description}
                                        type={'categories'}
                                    />
                                </div>
                            ))
                            : null}
                    </div>
                </div>
            </div>
            <div className={styles.button}>
                <div className={styles.text}>Перейти в</div>
                <Link href={CATALOG}><ButtonComponent apperance={'secondary'} type={'button'} size={'small'}><Htag
                    tag={'link'}>Портфолио</Htag></ButtonComponent></Link>
            </div>
        </>
    );
}


