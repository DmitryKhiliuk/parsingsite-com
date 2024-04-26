import React from 'react';
import styles from './sectionThreeWeb.module.sass'
import {Htag} from "@/components/Htag";
import {mobileCardsTwoService} from "@/data/mobileService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {webCardsService} from "@/data/webService";
import {CarouselComponent} from "@/components/carouselComponent";
import {parserService} from "@/data/parserService";

export const SectionThreeWeb = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h2'}>Наши преимущества</Htag></div>
                <div className={styles.desc}>Web-приложения стали основой современного интернета, позволяя бизнесам и
                    организациям предоставлять пользователям богатый и интерактивный опыт без необходимости установки
                    дополнительного программного обеспечения.
                </div>
                <div className={styles.cards}>
                    {webCardsService.map((el, index) => {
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
                    <CarouselComponent data={webCardsService} comp={'infoCard'}/>
                </div>
            </div>
        </section>
    );
};

