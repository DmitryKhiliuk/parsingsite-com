import React from 'react';
import styles from './sectionFourMobile.module.sass'
import {Htag} from "@/components/Htag";
import {mobileCardsOneService, mobileCardsTwoService} from "@/data/mobileService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {CarouselComponent} from "@/components/carouselComponent";

interface SectionFourMobileInterface {
    data: any
}
export const SectionFourMobile = ({data}:SectionFourMobileInterface) => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                <div className={styles.desc}>{data.description}
                </div>
                <div className={styles.cards}>
                    {Object.values(data.content).map((el: any, index) => {
                        if (index < 3)
                            return <InfoCard key={el.id} id={el.id} image={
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
                <div className={styles.cardsTwo}>
                    {Object.values(data.content).map((el: any, index) => {
                        if (index >= 3)
                            return <InfoCard key={el.id} id={el.id} image={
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
                <div className={styles.slider}>
                    <CarouselComponent data={Object.values(data.content)} comp={'infoCard'}/>
                </div>
            </div>
        </section>
    );
};

