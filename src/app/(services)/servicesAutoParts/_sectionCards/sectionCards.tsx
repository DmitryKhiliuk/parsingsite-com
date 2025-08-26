import React from 'react';
import styles from './sectionCards.module.sass'
import {Htag} from "@/components/Htag";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {CarouselComponent} from "@/components/carouselComponent";

// Тип пропсов для компонента секции карточек
interface SectionCardsType {
    data: any
}

export const SectionCards = ({data}: SectionCardsType) => {
    // Формируем массив карточек для отображения
    const dataCards = Object.values(data.cards)

    return (
        // Основная секция с карточками
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}> <Htag tag={'h2'}>{data.title}</Htag></div>
                {/* Описание/подзаголовок секции */}
                <div className={styles.subTitle}>{data.description}</div>
                {/* Список карточек */}
                <div className={styles.cards}>
                    {dataCards.map((el: any) => {
                        return <InfoCard key={el.id} id={el.id} image={
                            // Картинка карточки
                            <Image
                                src={el.src}
                                width={40}
                                height={40}
                                alt="icon"
                                quality={100}
                            />
                        } title={el.title} text={el.text} type={'service'}/>
                    })}
                </div>
                {/* Слайдер с карточками для мобильных устройств */}
                <div className={styles.slider}>
                    <CarouselComponent data={dataCards} comp={'infoCard'}/>
                </div>
            </div>
        </section>
    );
};
