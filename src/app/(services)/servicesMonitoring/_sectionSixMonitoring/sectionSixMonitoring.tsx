import React from 'react';
import styles from './sectionSixMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {monitoringCardsService, monitoringInfo} from "@/data/monitoringSevice";
import {ArtCard} from "@/components/artCard";
import Link from "next/link";
import {CarouselComponent} from "@/components/carouselComponent";

export const SectionSixMonitoring = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h2'}>Вклад парсинга цен в продажи</Htag></div>
                <div className={styles.box}>
                    <div className={styles.text}>Парсинг цен из интернет-магазинов играет ключевую роль <br/> в
                        мониторинге цен, позволяя:
                    </div>
                    <Link href={'/catalogSearch/categories/83?per_page=9'} className={styles.button}>
                        <ButtonComponent apperance={'primary'} size={'large'} type={'button'}>
                            <Htag tag={'link'}>Просмотреть примеры</Htag>
                        </ButtonComponent>
                    </Link>
                </div>
                <div className={styles.cards}>
                    {monitoringInfo.map((el) => {
                        return <ArtCard key={el.id} id={el.id} url={el.url} title={el.title}
                                        description={el.description} type={'monit'}/>
                    })}
                </div>
                <div className={styles.slider}>
                    <CarouselComponent data={monitoringInfo} comp={'artCard'}/>
                </div>
            </div>
        </section>
    );
};

