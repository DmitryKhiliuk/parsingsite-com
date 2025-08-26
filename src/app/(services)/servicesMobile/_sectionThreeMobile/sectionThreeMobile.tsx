import React from 'react';
import styles from './sectionThreeMobile.module.sass'
import {mobileCardsOneService} from "@/data/mobileService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {CarouselComponent} from "@/components/carouselComponent";
import {parserService} from "@/data/parserService";

// Тип пропсов для компонента секции
interface SectionThreeMobileInterface {
    data: any
}

export const SectionThreeMobile = ({data}: SectionThreeMobileInterface) => {
    return (
        // Основная секция с карточками преимуществ
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                {/* Список карточек преимуществ */}
                <div className={styles.cards}>
                    {Object.values(data.content).map((el: any,index) => {
                        return <InfoCard key={el.id} id={el.id} image={
                            // Картинка карточки
                            <Image
                                src={mobileCardsOneService[index].src}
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
