import React from 'react';
import styles from './ourServices.module.sass'
import {Htag} from "@/components/Htag";
import {ServiceCard} from "@/app/_ourServices/serviceCard";
import Link from "next/link";
import {AI, MOBILE, MONIT, PARS, PARTS, REGISTRATION, WEB} from "@/const/routes";

interface OurServicesPropsType {
    data: any;
}

// Компонент OurServices отвечает за вывод секции "Наши услуги" на главной странице
const OurServices = ({data} : OurServicesPropsType) => {
    // href — массив ссылок для каждой услуги
    const href = [PARS, MONIT, WEB, MOBILE, AI, PARTS]

    // Формируем массив объектов услуг для передачи в ServiceCard
    const services: any= []
    Object.values(data).map((el: any, index) => {
        services.push({name: el.title, number: el.number, img: el.image, href: href[index]})
    })

    // menuLinksList — массив ссылок для меню каждой услуги (пример структуры)
    const menuLinksList = [
        [
            { label: 'Ссылка 1', href: '#' },
            { label: 'Ссылка 2', href: '#' },
            { label: 'Ссылка 1', href: '#' },
            { label: 'Ссылка 2', href: '#' },
        ],
        [
            { label: 'Ссылка 3', href: '#' },
            { label: 'Ссылка 4', href: '#' },
            { label: 'Ссылка 3', href: '#' },
            { label: 'Ссылка 4', href: '#' },
        ],
        [ { label: 'Ссылка 3', href: '#' },
            { label: 'Ссылка 4', href: '#' },
            { label: 'Ссылка 3', href: '#' },
            { label: 'Ссылка 4', href: '#' },],
        [],
        [
            { label: 'Ссылка 9', href: '#' },
            { label: 'Ссылка 10', href: '#' },
        ],
    ];

    return (
        // Основной контейнер секции "Наши услуги"
        <section className={styles.main} id={'ourServices'}>
            <div className={styles.container}>
                <header className={styles.header}>
                    {/* Заголовок секции */}
                    <Htag tag={'h2'}>Наши услуги</Htag>
                    {/* Подзаголовок секции */}
                    <Htag tag={'h3accord'}>Что мы предлагаем</Htag>
                </header>

                <nav className={styles.cards}>
                    {
                        services.map((el, idx) => {
                            // Для третьей плитки (индекс 2) side='left', для остальных 'right'
                            const side = idx === 2 ? 'left' : 'right';
                            return <Link href={el.href} key={el.number} >
                                <ServiceCard
                                    name={el.name}
                                    number={el.number}
                                    img={el.img}
                                    side={side}
                                    menuLinks={menuLinksList[idx] || []}
                                />
                            </Link>
                        })
                    }
                    <div style={{background: '#242424'}}></div>
                </nav>
            </div>
        </section>
    );
};
export default OurServices;