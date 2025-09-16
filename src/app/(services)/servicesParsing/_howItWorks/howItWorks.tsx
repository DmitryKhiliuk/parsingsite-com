'use client'
import React from 'react';
import styles from './howItWorks.module.sass'
import {HowItWorksPhoto, parserService} from "@/data/parserService";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {ArtCard} from "@/components/artCard";
import {ModalWrapper} from "@/components/modalWrapper";
import Link from "next/link";
import {CATALOG} from "@/const/routes";
import {MobileCarousel} from "@/components/mobileCarousel";
import {CarouselComponent} from "@/components/carouselComponent";
import {ModalForForm} from "@/components/modalForForm";

// Тип пропсов для компонента секции
interface HowItWorksInterface {
    data: any
}

export const HowItWorks = ({data}: HowItWorksInterface) => {
    return (
        // Основная секция "Как это работает"
        <section className={styles.container}>
            <div className={styles.topBox}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h2'}>{data.title}:</Htag></div>
                {/* Кнопки: оставить заявку и посмотреть примеры */}
                <div className={styles.buttons}>
                    <ModalForForm
                        type={'catalog-form'}
                        header={'Оставьте заявку, и мы свяжемся с вами в ближайшее время'}
                        tag={'Парсинг сайтов'}
                        buttonProps={
                            {
                                apperance: 'primary',
                                size: 'large',
                                type: 'button',
                                children: <Htag tag={'link'}>Заказать услугу</Htag>
                            }
                        }/>
                    <Link href={`${CATALOG}`}><ButtonComponent apperance={'secondary'} size={'large'}
                                                               type={'submit'}><Htag tag={'link'}>Посмотреть
                        примеры</Htag></ButtonComponent></Link>
                </div>
            </div>
            {/* Список карточек этапов работы */}
            <div className={styles.cards}>
                {Object.values(data.items).map((el: any) => {
                    return <ArtCard key={el.id} id={el.id} url={el.url} title={el.title} description={el.description}
                                    type={'pars'}/>
                })}
            </div>
            {/* Мобильный слайдер с карточками этапов */}
            <div className={styles.cardsMobile}>
                <CarouselComponent data={Object.values(data.items)} comp={'artCard'} title={'Как это работает:'}/>
            </div>
        </section>
    );
};
