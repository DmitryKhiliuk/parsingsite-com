import React from 'react';
import styles from './sectionThreeWeb.module.sass'
import {Htag} from "@/components/Htag";
import {mobileCardsTwoService} from "@/data/mobileService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {webCardsService} from "@/data/webService";
import {CarouselComponent} from "@/components/carouselComponent";
import {parserService} from "@/data/parserService";

// Тип пропсов для компонента секции
interface SectionThreeWebPropsType {
    data: any
}

export const SectionThreeWeb = ({data}:SectionThreeWebPropsType) => {
    return (
        // Основная секция с карточками преимуществ веб-сервисов
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                {/* Описание секции */}
                <div className={styles.desc}>{data.description}</div>
                {/* Список карточек преимуществ */}
                <div className={styles.cards}>
                    {Object.values(data.content).map((el: any, index) => {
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
                    <CarouselComponent data={Object.values(data.content)} comp={'infoCard'}/>
                </div>
            </div>
        </section>
    );
};
