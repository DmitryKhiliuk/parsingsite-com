import React from 'react';
import {VideoComponent} from "@/app/about/_videoComponent";
import styles from './about.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {ABOUT, CONTACTS, MAIN} from "@/const/routes";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {CarouselComponent} from "@/components/carouselComponent";
import {aboutCard, personalData, whyUns} from "@/data/dataAbout";
import {Numbers} from "@/app/_numbers";
import {OrderParser} from "@/app/_orderParser";
import {ArtCard} from "@/components/artCard";
import {PersonalCard} from "@/app/about/_personalCard";
import Link from "next/link";
import {parserService} from "@/data/parserService";
import type {Metadata} from "next";

const crumbs: CrumbsType[] = [
    {label: 'Главная', url: MAIN},
    {label: 'О нас', url: ABOUT},
]

export const metadata: Metadata = {
    title: "О нас - Парсинг сайтов",
    description: "О нас - . Парсинг сайтов .Заказать парсинг сайтов, товаров. Получение и обновление данных в Excel формате.",
};



const About = () => {
    return (
        <div className={styles.main}>
            <section className={styles.topSection}>
                <div className={styles.container}>
                    <div className={styles.crumbs}><BreadCrumbs data={crumbs}/></div>
                    <div className={styles.titleBox}>
                        <div className={styles.title}><Htag tag={'h1'}>Мы - те, кто знает, как извлечь максимум из
                            данных.</Htag></div>
                        <div className={styles.mainDescBox}>
                            <div className={styles.titleDesc}>Наши проекты – это ваш ключ к успеху, их можно посмотреть
                                в нашем портфолио, которое всегда актуально и полно новинок.
                            </div>
                            <Link href={CONTACTS} className={styles.titleButton}>
                                <ButtonComponent apperance={'secondary'} type={'submit'} size={'large'}>
                                    <Htag tag={'link'}>Оставить заявку</Htag>
                                </ButtonComponent>
                            </Link>
                        </div>
                    </div>
                    <div className={styles.video}>
                        <VideoComponent/>
                    </div>
                </div>
            </section>
            <section className={styles.secondSection}>
                <CarouselComponent data={aboutCard} title={'Мы предоставляем'} comp={'about'}/>
            </section>
            <Numbers version={'black'}/>
            <section className={styles.whyUns}>
                <div className={styles.whyTitleBox}>
                    <Htag tag={'h2'}>Почему с нами?</Htag>
                    <Link href={CONTACTS}>
                        <ButtonComponent apperance={'primary'} size={'large'} type={'submit'}>
                            <Htag tag={'link'}>Связаться с нами</Htag>
                        </ButtonComponent>
                    </Link>
                </div>
                <div className={styles.cards}>
                    {whyUns.map((el) => {
                        return <ArtCard key={el.id} id={el.id} title={el.title} url={el.url}
                                        description={el.description} type={'about'}/>
                    })}
                </div>
                <div className={styles.slider}>
                    <CarouselComponent data={whyUns} comp={'artCard'}/>
                </div>
            </section>
            <section className={styles.personal}>
                <Htag tag={'h2'}>Наша команда</Htag>
                <div className={styles.personalCards}>
                    {personalData.map((el) => {
                            return <PersonalCard key={el.id} id={el.id} url={el.url} name={el.name} desc={el.desc}/>
                        })}
                </div>
                <div className={styles.slider}>
                    <CarouselComponent data={personalData} comp={'personal'}/>
                </div>
            </section>
            <OrderParser/>
        </div>
    );
};

export default About;