'use client'
import React, {useEffect, useRef, useState} from 'react';
import styles from './aboutMian.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import {ABOUT} from "@/const/routes";
import {Balls2} from "@/components/balls";
import gsap from "gsap";
import {ScrollToPlugin} from "gsap/ScrollToPlugin";

// Компонент AboutMain отвечает за вывод секции "О компании" на главной странице
const AboutMain = ({data}: any) => {

    const elementRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState(0);
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const check = () => setIsDesktop(window.innerWidth > 768);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);
    gsap.registerPlugin(ScrollToPlugin)

    useEffect(() => {
        const onScroll = () => {
            if (elementRef.current) {
                const rect = elementRef.current.getBoundingClientRect();
                setPosition(rect.top);
            }
        };

        // Добавляем слушатель события прокрутки
        window.addEventListener('scroll', onScroll);

        // Вызываем обработчик один раз для первоначального значения
        onScroll();

        // Удаляем слушатель при размонтировании компонента
        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    // Обработчик скролла мышью: скроллит к блоку "el_3" при определённых условиях
    const handleScroll = (event) => {

        if (event.deltaY > 0 && position > 0) {
            gsap.to(window, {duration: 0.1, scrollTo: '#aboutMain'})
        }
        if (event.deltaY > 0 && position <= 10) {
            gsap.to(window, {duration: 0.1, scrollTo: '#numbers'})
        }
        if (event.deltaY < 0 && position < -1) {
            gsap.to(window, {duration: 0.1, scrollTo: '#aboutMain'})
        }
        if (event.deltaY < 0  && position >= -1) {
            gsap.to(window, {duration: 0, scrollTo: '#el_3'})
        }

    }
    return (
        // Основной контейнер секции "О компании"
        <section className={styles.about} id={'aboutMain'} ref={elementRef}>
            {/* Декоративные шары */}
            {isDesktop && (
                <div onWheel={handleScroll} className={styles.balls}>
                    <Balls2 colorBall={'rgba(39, 148, 0, 0.5)'}/>
                </div>
            )}
            <div className={styles.container}>
                <div className={styles.titleBox}>
                    {/* Заголовок секции */}
                    <div className={styles.title}>
                        <Htag tag={'h2'}>{data.title}</Htag>
                    </div>
                </div>
                <div className={styles.content}>
                    {/* Фото компании */}
                    <div className={styles.photo}>
                        <Image
                            src="/photo/aboutMain.jpg"
                            fill={true}
                            alt="aboutMain"
                            className={styles.img}
                        />
                    </div>
                    {/* Описание компании и кнопка перехода */}
                    <div className={styles.description}>
                        <div className={styles.text}>
                            {/* Описание из данных (HTML) */}
                            <div dangerouslySetInnerHTML={{__html: data.text}}/>
                        </div>
                        <Link href={ABOUT} className={styles.button}>
                            <ButtonComponent type={'button'} size={'large'} apperance={'secondary'}><Htag tag={'link'}>Подробнее
                                о нас</Htag></ButtonComponent>
                        </Link>

                    </div>

                </div>

            </div>
        </section>
    );
};
export default AboutMain;
