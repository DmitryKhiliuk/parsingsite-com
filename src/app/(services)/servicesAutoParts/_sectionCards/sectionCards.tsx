import React from 'react';
import styles from './sectionCards.module.sass'
import {Htag} from "@/components/Htag";
import {monitoringCardsService} from "@/data/monitoringSevice";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";

export const SectionCards = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}> <Htag tag={'h2'}>Преимущества мониторинга цен</Htag></div>
                <div className={styles.subTitle}>Мониторинг цен на товары предоставляет следующие возможности для бизнеса:</div>
                <div className={styles.cards}>
                    {monitoringCardsService.map((el) => {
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
                {/*<div className={styles.slider}>
                    <CarouselComponent data={monitoringCardsService} comp={'infoCard'}/>
                </div>*/}
            </div>
        </section>
    );
};

