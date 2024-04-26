import React from 'react';
import styles from './sectionFourMobile.module.sass'
import {Htag} from "@/components/Htag";
import {mobileCardsOneService, mobileCardsTwoService} from "@/data/mobileService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {CarouselComponent} from "@/components/carouselComponent";

export const SectionFourMobile = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h2'}>Наши преимущества</Htag></div>
                <div className={styles.desc}>При правильном применении, парсинг мобильных приложений может стать мощным
                    инструментом для развития и оптимизации мобильных продуктов, помогая в адаптации к меняющимся
                    требованиям рынка и улучшении пользовательского опыта.
                </div>
                <div className={styles.cards}>
                    {mobileCardsTwoService.map((el, index) => {
                        if (index < 3)
                            return <InfoCard key={el.id} id={el.id} image={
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
                <div className={styles.cardsTwo}>
                    {mobileCardsTwoService.map((el, index) => {
                        if (index >= 3)
                            return <InfoCard key={el.id} id={el.id} image={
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
                <div className={styles.slider}>
                    <CarouselComponent data={mobileCardsTwoService} comp={'infoCard'}/>
                </div>
            </div>
        </section>
    );
};

