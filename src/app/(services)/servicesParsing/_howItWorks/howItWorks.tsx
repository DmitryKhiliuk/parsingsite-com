import React from 'react';
import styles from './howItWorks.module.sass'
import {HowItWorksPhoto} from "@/data/parserService";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {ArtCard} from "@/components/artCard";

export const HowItWorks = () => {
    return (
        <section className={styles.container}>
            <div className={styles.topBox}>
                <div className={styles.title}><Htag tag={'h2'}>Как это работает:</Htag></div>
                <div className={styles.buttons}>
                    <ButtonComponent apperance={'primary'} size={'large'} type={'submit'}><Htag tag={'link'}>Оставить заявку</Htag></ButtonComponent>
                    <ButtonComponent apperance={'secondary'} size={'large'} type={'submit'}><Htag tag={'link'}>Посмотреть примеры</Htag></ButtonComponent>
                </div>
            </div>
            <div className={styles.cards}>
                {HowItWorksPhoto.map((el) => {
                    return <ArtCard key={el.id} id={el.id} url={el.url} title={el.title} description={el.description} type={'pars'}/>
                })}
            </div>
        </section>
    );
};

