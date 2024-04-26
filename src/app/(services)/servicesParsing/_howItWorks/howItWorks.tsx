'use client'
import React from 'react';
import styles from './howItWorks.module.sass'
import {HowItWorksPhoto, parserService} from "@/data/parserService";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {ArtCard} from "@/components/artCard";
import {ModalWrapper} from "@/components/modalWrapper";
import Link from "next/link";
import {CATALOG} from "@/const/routes";
import {MobileCarousel} from "@/components/mobileCarousel";
import {CarouselComponent} from "@/components/carouselComponent";

export const HowItWorks = () => {
    return (
        <section className={styles.container}>
            <div className={styles.topBox}>
                <div className={styles.title}><Htag tag={'h2'}>Как это работает:</Htag></div>
                <div className={styles.buttons}>
                    <ModalWrapper title={'Оставить заявку'} apperance={'primary'}/>
                    <Link href={`${CATALOG}/categories/all?per_page=9`}><ButtonComponent apperance={'secondary'} size={'large'} type={'submit'}><Htag tag={'link'}>Посмотреть примеры</Htag></ButtonComponent></Link>
                </div>
            </div>
            <div className={styles.cards}>
                {HowItWorksPhoto.map((el) => {
                    return <ArtCard key={el.id} id={el.id} url={el.url} title={el.title} description={el.description} type={'pars'}/>
                })}
            </div>
            <div className={styles.cardsMobile}>
                <CarouselComponent data={HowItWorksPhoto} comp={'artCard'} title={'Как это работает:'}/>
            </div>
        </section>
    );
};

