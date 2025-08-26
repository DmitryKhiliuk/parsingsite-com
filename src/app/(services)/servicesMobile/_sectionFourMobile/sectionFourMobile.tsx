import React from 'react';
import styles from './sectionFourMobile.module.sass'
import {Htag} from "@/components/Htag";
import {mobileCardsOneService, mobileCardsTwoService} from "@/data/mobileService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {CarouselComponent} from "@/components/carouselComponent";

// Тип пропсов для компонента секции
interface SectionFourMobileInterface {
    data: any
}
export const SectionFourMobile = ({data}:SectionFourMobileInterface) => {
    return (
        // Основная секция с карточками преимуществ
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                {/* Описание секции */}
                <div className={styles.desc}>{data.description}
                </div>
                {/* Первая группа карточек (первые 3) */}
                <div className={styles.cards}>
                    {Object.values(data.content).map((el: any, index) => {
                        if (index < 3)
                            return <InfoCard key={el.id} id={el.id} image={
                                // Картинка карточки
                                <Image
                                    src={mobileCardsTwoService[index].src}
                                    width={40}
                                    height={40}
                                    alt="icon"
                                    quality={100}
                                />
                            } title={el.title} text={el.text} type={'service'}/>
                    })}
                </div>
                {/* Вторая группа карточек (остальные) */}
                <div className={styles.cardsTwo}>
                    {Object.values(data.content).map((el: any, index) => {
                        if (index >= 3)
                            return <InfoCard key={el.id} id={el.id} image={
                                // Картинка карточки
                                <Image
                                    src={mobileCardsTwoService[index].src}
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
