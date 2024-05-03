import React from 'react';
import styles from './sectionThreeMobile.module.sass'
import {mobileCardsOneService} from "@/data/mobileService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {CarouselComponent} from "@/components/carouselComponent";
import {parserService} from "@/data/parserService";

export const SectionThreeMobile = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h2'}>Для чего нужен парсинг мобильных приложений?</Htag></div>
                <div className={styles.cards}>
                    {mobileCardsOneService.map((el) => {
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
                    <CarouselComponent data={mobileCardsOneService} comp={'infoCard'}/>
                </div>
            </div>
        </section>
    );
};

