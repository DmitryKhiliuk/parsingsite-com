import React from 'react';
import styles from './sectionCards.module.sass'
import {Htag} from "@/components/Htag";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {CarouselComponent} from "@/components/carouselComponent";

interface SectionCardsType {
    data: any
}

export const SectionCards = ({data}: SectionCardsType) => {

    const dataCards = Object.values(data.cards)

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}> <Htag tag={'h2'}>{data.title}</Htag></div>
                <div className={styles.subTitle}>{data.description}</div>
                <div className={styles.cards}>
                    {dataCards.map((el: any) => {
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
                    <CarouselComponent data={dataCards} comp={'infoCard'}/>
                </div>
            </div>
        </section>
    );
};

