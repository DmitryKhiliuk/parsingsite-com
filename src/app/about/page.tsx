import React from 'react';
import {VideoComponent} from "@/app/about/_videoComponent";
import styles from './about.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {ABOUT, AI, CONTACTS, MAIN, OLD_URL, WP} from "@/const/routes";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {CarouselComponent} from "@/components/carouselComponent";
import {ArtCard} from "@/components/artCard";
import {PersonalCard} from "@/app/about/_personalCard";
import Link from "next/link";
import type {Metadata} from "next";
import {oauth} from "@/utils/oauth";
import {CrumbsType} from "@/types/types";
import Numbers from "@/app/_numbers/numbers";
import OrderParser from "@/app/_orderParser/orderParser";


const crumbs: CrumbsType[] = [
    {label: 'Главная', url: MAIN},
    {label: 'О нас', url: ABOUT},
]

async function getDataPage() {

    const url = `${WP}/about?acf_format=standard`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo;
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${ABOUT}`,
        },
    };
}




const About = async () => {
    // Получаем данные страницы "О нас" с сервера
    const dataPage = await getDataPage()
    // Извлекаем объект данных из ответа
    const data = dataPage[0].acf

    return (
        <div className={styles.main}>
            {/* Верхний блок с заголовком, описанием, кнопкой и видео */}
            <section className={styles.topSection}>
                <div className={styles.container}>
                    {/* Хлебные крошки для навигации */}
                    <div className={styles.crumbs}><BreadCrumbs data={crumbs}/></div>
                    <div className={styles.titleBox}>
                        <div className={styles.title}><Htag tag={'h1'}>{data.title}</Htag></div>
                        <div className={styles.mainDescBox}>
                            <div className={styles.titleDesc}>
                                {data.description}
                            </div>
                            {/* Кнопка для перехода к заявке */}
                            <Link href={CONTACTS} className={styles.titleButton}>
                                <ButtonComponent apperance={'secondary'} type={'submit'} size={'large'}>
                                    <Htag tag={'link'}>Оставить заявку</Htag>
                                </ButtonComponent>
                            </Link>
                        </div>
                    </div>
                    {/* Видео-блок */}
                    <div className={styles.video}>
                        <VideoComponent/>
                    </div>
                </div>
            </section>
            {/* Блок с карточками преимуществ и слайдером */}
            <section className={styles.secondSection}>
                <CarouselComponent data={Object.values(data.block_1.cards)} title={data.block_1.sub_title} comp={'about'}/>
            </section>
            {/* Блок с цифрами/статистикой */}
            <Numbers version={'black'} data={data.stata}/>
            {/* Блок "Почему с нами?" с карточками и кнопкой */}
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
                    {/* Карточки преимуществ */}
                    {Object.values(data.block_2.cards).map((el:any) => {
                        return <ArtCard key={el.id} id={el.id} title={el.title} url={el.url}
                                        description={el.description} type={'about'}/>
                    })}
                </div>
                {/* Слайдер преимуществ */}
                <div className={styles.slider}>
                    <CarouselComponent data={Object.values(data.block_2.cards)} comp={'artCard'}/>
                </div>
            </section>
            <section className={styles.personal} id={'personal'}>
                <Htag tag={'h2'}>{data.block_3.sub_title}</Htag>
                <div className={styles.personalCards}>
                    {Object.values(data.block_3.personal).map((el:any) => {
                            return <PersonalCard key={el.id} id={el.id} url={el.url} name={el.name} desc={el.desc} role={el.role} contacts={el.contacts}/>
                        })}
                </div>
                <div className={styles.slider}>
                    <CarouselComponent data={Object.values(data.block_3.personal)} comp={'personal'}/>
                </div>
            </section>
            <OrderParser topID={'#personal'} visible={true} type={'main'}/>
        </div>
    );
};

export default About;