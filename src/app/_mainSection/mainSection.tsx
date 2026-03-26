'use client'
import React, {Suspense, useRef, useState, useEffect} from 'react';
import styles from './mainSection.module.sass'
import {Htag} from "@/components/Htag";
import dynamic from 'next/dynamic';
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Link from "next/link";
import Slider from "@/app/_mainSection/slider/slider";

// Компонент MainSection отвечает за главный блок главной страницы

// Динамический импорт Balls2 только для больших экранов
const Balls2 = dynamic(() => import("@/components/balls").then(mod => ({ default: mod.Balls2 })), {
    ssr: false,
    loading: () => null
});

// Хук для проверки размера экрана (isDesktop / isMobile)
const useScreenSize = () => {
    const [isDesktop, setIsDesktop] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const checkScreenSize = () => {
            setIsDesktop(window.innerWidth > 1400);
            setIsMobile(window.innerWidth <= 768);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    return { isDesktop, isMobile, mounted };
};

interface MainSectionPropsType {
   data: any;
   place: 'parts' | 'main'
}

// Основной компонент главной секции
const MainSection = ({data, place}: MainSectionPropsType) => {
    // Получаем информацию о размере экрана
    const { isDesktop, isMobile, mounted } = useScreenSize();

    // Регистрируем GSAP ScrollToPlugin для анимации скролла
    gsap.registerPlugin(ScrollToPlugin)

    // Обработчик скролла мышью: скроллит к блоку услуг или вверх
    const handleScroll = (event) => {

        if (event.deltaY > 0) {
            // Скролл вниз — к секции "Наши услуги"
            gsap.to(window, {duration: 0.1, scrollTo: '#ourServices'})

        }
        if (event.deltaY < 0) {
            // Скролл вверх — к началу страницы
            gsap.to(window, {duration: 0, scrollTo: 0})
        }

    }

    return (
        <section className={styles.main}>
            {mounted && isDesktop && (
                <div onWheel={handleScroll} className={styles.balls}>
                    <Balls2 colorBall={'rgba(0,0,0,0.1)'}/>
                </div>
            )}
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.title}>
                        <Htag tag={'h1title'}>{data.title}</Htag>
                    </div>
                    <ol className={styles.list}>
                        {Object.values(data.desc).map((el:any) => {
                            if (place === 'main') {
                                return <li key={el} className={styles.item}>
                                    <div className={styles.point}></div>
                                    <p>{el}</p>
                                </li>
                            }
                            if (place === 'parts') {
                                return <li key={el} className={styles.item}>
                                    <div className={styles.point}></div>
                                    <Link href={'#'}><p>{el}</p></Link>
                                </li>
                            }

                        })}
                    </ol>
                </header>
                {mounted && !isMobile && (
                    <div className={styles.slider}>
                        <Suspense fallback={<div/>}><Slider data={data.slider}/></Suspense>
                    </div>
                )}
            </div>
        </section>
    );
};
export default MainSection;
