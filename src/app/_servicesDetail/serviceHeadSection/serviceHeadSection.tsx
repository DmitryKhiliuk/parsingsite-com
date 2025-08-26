'use client'
import React from 'react';
import styles from './serviceHeadSection.module.sass'
import {Htag} from "@/components/Htag";
import {dataDetail} from "@/data/dataServiceDetail";

interface ServiceHeadSectionPropsType {
    element: number
    name: string
}

// Компонент ServiceHeadSection отвечает за заголовок секции услуги и обработку скролла/клика
export const ServiceHeadSection = ({element, name}: ServiceHeadSectionPropsType) => {
    // width — ширина окна, scroll — текущая позиция скролла
    const [width, setWidth] = React.useState(0);
    const [scroll, setScroll] = React.useState(0);


    // Обработчик скролла: обновляет scroll и width
    const handleScroll = () => {
        setScroll(window.scrollY)
        setWidth(window.innerWidth)
    }
    // Обработчик клика по заголовку: скроллит к нужному блоку в зависимости от element и ширины экрана
    const onClickHandler = () => {
        if (element === 0 ) {
            if (width > 1280) window.scrollTo(0, 2048)
            if (width <= 1280) window.scrollTo(0, 2548)
        }
        if (element === 1 ) {
            if (width > 1394) window.scrollTo(0, 2740)
            if (width <= 1394) window.scrollTo(0, 2704)
            if (width <= 1280) window.scrollTo(0, 3148)
        }
        if (element === 2 ) {
            if (width > 1394) window.scrollTo(0, 3420)
            if (width <= 1394) window.scrollTo(0, 3340)
            if (width <= 1280) window.scrollTo(0, 3840)
        }
        if (element === 3 ) {
            if (width > 1394) window.scrollTo(0, 4400)
            if (width <= 1394) window.scrollTo(0, 4120)
            if (width <= 1280) window.scrollTo(0, 4690)
        }
    }

    // Подписываемся на событие скролла при маунте компонента
    React.useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    // Возвращает компонент "ПОДРОБНЕЕ" при достижении определённого скролла для каждого блока
    const getDetail = () => {
        if(scroll > 2730 && element === 0 ) return  <Htag tag={'h7'}>ПОДРОБНЕЕ</Htag>
        if(scroll > 3400 && element === 1 ) return  <Htag tag={'h7'}>ПОДРОБНЕЕ</Htag>
        if(scroll > 4000 && element === 2 ) return  <Htag tag={'h7'}>ПОДРОБНЕЕ</Htag>
        if(scroll > 4700 && element === 3 ) return  <Htag tag={'h7'}>ПОДРОБНЕЕ</Htag>
        else return <Htag tag={'h7'}>НАШИ УСЛУГИ</Htag>
    }

    const detail = getDetail()

    return (
        <section className={styles.main} onClick={onClickHandler}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.title}>
                        <div className={styles.numb}>
                            <p>{`0${element+1}`}</p>
                        </div>
                        <Htag tag={'h2cards'}>{name.toUpperCase()}</Htag>
                    </div>
                    <div className={styles.label}>
                        <span></span>
                        {detail}
                    </div>
                </header>
            </div>
        </section>
    );
};
