import React from 'react';
import styles from './sectionFourMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import {monitoringCardsService} from "@/data/monitoringSevice";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import {CONTACTS, PRICE} from "@/const/routes";
import {CarouselComponent} from "@/components/carouselComponent";
import {parserService} from "@/data/parserService";

export const SectionFourMonitoring = () => {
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
                <div className={styles.slider}>
                    <CarouselComponent data={monitoringCardsService} comp={'infoCard'}/>
                </div>
                <Link href={CONTACTS} className={styles.buttons}>
                    <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}>
                    <Htag tag={'link'}>Связаться с нами</Htag>
                    </ButtonComponent>
                    <div className={styles.link}><Link href={PRICE}><Htag tag={'link'}>Узнать цены</Htag></Link></div>
                </Link>
            </div>
        </section>
    );
};

