import React from 'react';
import styles from './sectionSixMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {monitoringCardsService, monitoringInfo} from "@/data/monitoringSevice";
import {ArtCard} from "@/components/artCard";
import Link from "next/link";
import {CarouselComponent} from "@/components/carouselComponent";

// Компонент SectionSixMonitoring отвечает за вывод блока "Вклад парсинга цен в продажи" секции мониторинга цен
export const SectionSixMonitoring = () => {
    return (
        // Основной контейнер секции
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h2'}>Вклад парсинга цен в продажи</Htag></div>
                <div className={styles.box}>
                    {/* Описание секции и кнопка перехода к примерам */}
                    <div className={styles.text}>Парсинг цен из интернет-магазинов играет ключевую роль <br/> в
                        мониторинге цен, позволяя:
                    </div>
                    <Link href={'/shop'} className={styles.button}>
                        <ButtonComponent apperance={'primary'} size={'large'} type={'button'}>
                            <Htag tag={'link'}>Просмотреть примеры</Htag>
                        </ButtonComponent>
                    </Link>
                </div>
                {/* Карточки преимуществ парсинга */}
                <div className={styles.cards}>
                    {monitoringInfo.map((el) => {
                        return <ArtCard key={el.id} id={el.id} url={el.url} title={el.title}
                                        description={el.description} type={'monit'}/>
                    })}
                </div>
                {/* Слайдер карточек */}
                <div className={styles.slider}>
                    <CarouselComponent data={monitoringInfo} comp={'artCard'}/>
                </div>
            </div>
        </section>
    );
};
