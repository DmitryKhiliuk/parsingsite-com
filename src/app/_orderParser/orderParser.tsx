'use client'
import React, {useEffect, useRef, useState} from 'react';
import styles from './orderParser.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import Phone from '../../../public/icons/phoneIcon.svg'
import {CONTACTS} from "@/const/routes";
import {Balls2} from "@/components/balls";
import gsap from "gsap";
import {ScrollToPlugin} from "gsap/ScrollToPlugin";
import cn from "classnames";
import {ModalWrapper} from "@/components/modalWrapper";
import {ModalForForm} from "@/components/modalForForm";

interface OrderParserPropsType {
    topID?: string
    visible: boolean
    type?: string
}

// Компонент OrderParser отвечает за вывод блока заказа парсинга и обработку скролла
const OrderParser = ({topID, visible, type}: OrderParserPropsType) => {
    // Ссылка на DOM-элемент блока
    const elementRef = useRef<HTMLDivElement>(null);
    // Состояние позиции блока относительно окна
    const [position, setPosition] = useState(0);
    // Регистрируем GSAP ScrollToPlugin для анимации скролла
    gsap.registerPlugin(ScrollToPlugin)

    // Эффект отслеживания скролла: обновляет позицию блока
    useEffect(() => {
        const onScroll = () => {
            if (elementRef.current) {
                const rect = elementRef.current.getBoundingClientRect();
                setPosition(rect.top);
            }
        };

        window.addEventListener('scroll', onScroll);

        onScroll();

        return () => {
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    // Обработчик скролла мышью: плавно скроллит к нужному блоку
    const handleScroll = (event) => {
        // Скролл вниз: если блок выше, скроллим к orderParser или footer
        if (event.deltaY > 0 && position > 0) {
            gsap.to(window, {duration: 0.1, scrollTo: '#orderParser'})
        }
        if (event.deltaY > 0 && position <= 10) {
            gsap.to(window, {duration: 0.1, scrollTo: '#footer'})
        }
        // Скролл вверх: если блок ниже, скроллим к orderParser или topID
        if (event.deltaY < 0 && position < -1) {
            gsap.to(window, {duration: 0.1, scrollTo: '#orderParser'})
        }
        if (event.deltaY < 0 && position >= -1) {
            gsap.to(window, {duration: 0, scrollTo: topID})
        }

    }

    return (
        <section className={styles.main} id={'orderParser'} ref={elementRef}>
            <div className={cn(styles.balls, !visible && styles.visBalls)} onWheel={handleScroll}>
                <Balls2 colorBall={'rgba(0,0,0,0.1)'}/>
            </div>
            <div className={styles.container}>
                <div className={styles.mainBlock}>
                    <div className={styles.title}>
                        <Htag tag={'h2'}>Заказать парсер сайтов</Htag>
                    </div>
                    <div className={styles.content}>
                        <div className={styles.description}>
                            <div className={styles.text}>
                                <p>У нас можно заказать</p>
                                <div className={styles.list}>
                                    <div className={styles.item}>
                                        <div className={styles.point}></div>
                                        <p>Парсер сайтов любой сложности</p>
                                    </div>
                                    <div className={styles.item}>
                                        <div className={styles.point}></div>
                                        <p>Парсер товаров с сайта любой сложности</p>
                                    </div>
                                    <div className={styles.item}>
                                        <div className={styles.point}></div>
                                        <p>Парсер данных и информации с сайта любой сложности</p>
                                    </div>
                                </div>
                                <p>Дополнительно выполняем анализ и преобразование данных, с целью их структурированного
                                    представления в Excel, CSV и JSON. Мы можем разработать программу парсер для любых
                                    сайтов <span>для сравнения цен конкурентов</span>.</p>
                                <div className={styles.attentionBlock}>
                                    <Image
                                        src={'/icons/dangerTriangle.svg'}
                                        width={24}
                                        height={24}
                                        alt="danger"
                                        quality={100}
                                    />
                                    <p>У нас самые выгодные цены на парсеры сайтов в Москве и всей России</p>
                                </div>
                                <p>Купить у нас парсер сайтов онлайн в интернете можно через форму обратной связи или по
                                    телефону:</p>
                            </div>
                            <div className={styles.buttons}>
                                <Link href={'tel:+7(989)190-27-19'} className={styles.button}>
                                    <ButtonComponent apperance={'primary'} size={'large'} type={'button'}>
                                        <div className={styles.buttonBox}>
                                            <Phone className={styles.icon}/>
                                            <Htag
                                                tag={'link'}>+7(989)190-27-19
                                            </Htag>
                                        </div>
                                    </ButtonComponent>
                                </Link>
                                <ModalForForm
                                    type={'modal-form'}
                                    header={'Введите свой номер и в течение 15 минут наш менеджер вам перезвонит'}
                                    tag={type || 'заказать услугу'}
                                    buttonProps={
                                        {
                                            apperance: 'primary',
                                            size: 'large',
                                            type: 'button',
                                            children: <Htag tag={'link'}>Заказать услугу</Htag>
                                        }
                                    }/>
                            </div>

                        </div>
                        <div className={styles.picture}>
                            <Image
                                src={'/elements/orderPars.svg'}
                                className={styles.img}
                                fill={true}
                                //width={534}
                                //height={356}
                                objectFit={'cover'}
                                alt="order"
                                quality={100}
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default OrderParser;