import React, {Suspense} from 'react';
import styles from './price.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {CONTACTS, MAIN, PRICE} from "@/const/routes";
import {Htag} from "@/components/Htag";
import {PriceServ} from "@/app/price/_priceServ";
import {Monitoring, monitoringDesc, parserDesc, Parsing, WEBPrice} from "@/data/price";
import {CatalogForm} from "@/components/catalogForm";
import Image from "next/image";
import {InfoCard} from "@/components/infoCard";
import Link from "next/link";
import {Example} from "@/app/price/_example";
import {CarouselComponent} from "@/components/carouselComponent";
import {parserService} from "@/data/parserService";
import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";

const crumbs: CrumbsType[] = [
    {label: 'Главная', url: MAIN},
    {label: 'Цены', url: PRICE},
]

const icon = <Image
    src="/icons/warningCircle.svg"
    width={24}
    height={24}
    alt="icon"
/>

export const metadata: Metadata = {
    title: "Цены",
    description: "Хотите узнать стоимость на услугу парсинг сайта? Цены на парсинг любых сайтов в Москве и России начинаются от 500 рублей. Выгодная цена на парсинг!",
};

const Price = () => {
    return (
        <div className={styles.container}>
            <div className={styles.crumbs}>
                <BreadCrumbs data={crumbs}/>
            </div>
            <div className={styles.title}>
                <Htag tag={'h1'}>Цены</Htag>
            </div>
            <div className={styles.topBlock}>
                <div className={styles.priceServices}>
                    <PriceServ title={'Парсинг'} content={Parsing}/>
                    <PriceServ title={'Мониторинг'} content={Monitoring}/>
                    <PriceServ title={'Парсинг WEB-приложения'} content={WEBPrice}/>
                </div>
                <div className={styles.form}>
                    <div className={styles.info}>
                        <div className={styles.icon}>{icon}</div>
                        <div className={styles.infoText}>
                            <div className={styles.infoDesc}>Парсинг цена, складывается: из часа работы программиста и
                                проект-менеджера
                            </div>
                            <div className={styles.infoPrice}><Htag tag={'h7'}>Час работы 2600₽</Htag></div>
                        </div>

                    </div>
                    <div className={styles.catalogForm}>
                        <CatalogForm title={'Отправить заявку'} component={'price'} idTag={'Цены'}/>
                    </div>
                </div>
            </div>
            <div className={styles.titleMob}><Htag tag={'h3'}>Для чего нужен мониторинг цен конкурентов?</Htag></div>
            <div className={styles.monitoringDesc}>
                <div className={styles.firstCard}>
                    <Htag tag={'h3'}>Для чего нужен мониторинг цен конкурентов?</Htag>
                    <div className={styles.firstText}>Цена на парсинг (сбор данных) может зависеть от нескольких
                        факторов, которые мы рассмотрим в этой статье.
                    </div>
                </div>
                {monitoringDesc.map((el) => {
                    return <InfoCard key={el.id}
                                     id={el.id}
                                     title={el.title}
                                     text={el.text}
                                     type={'price'}
                                     image={<Image
                                         src={el.src}
                                         width={40}
                                         height={40}
                                         alt={el.title}
                                     />}
                    />
                })}
            </div>
            <div className={styles.slider}>
                <CarouselComponent data={monitoringDesc} comp={'infoCard'} size={'large'}/>
            </div>
            <div className={styles.extraInfo}>
                <div className={styles.eiIcon}>{icon}</div>
                <div className={styles.eiText}>В заключение, стоимость парсинга зависит от множества факторов. Стоимость
                    будет выше, если источник данных сложный, необходимо использование специализированных программ,
                    объём данных большой, данные должны быть обработаны или имеют высокий уровень конфиденциальности.
                    Однако, стоимость парсинга данных всегда должна быть обоснована и пропорциональна сложности и объёму
                    данных.
                </div>
            </div>
            <div className={styles.titleParsingDesc}><Htag tag={'h3'}>Преимущество парсера на заказ</Htag></div>
            <div className={styles.parserDesc}>
                {parserDesc.map((el) => {
                    return <InfoCard key={el.id}
                                     id={el.id}
                                     title={el.title}
                                     text={el.text}
                                     type={'price'}
                                     image={<Image
                                         src={el.src}
                                         width={40}
                                         height={40}
                                         alt={el.title}
                                     />}
                    />
                })}
                <div className={styles.lastCard}>
                    <div className={styles.lastCardText}>Вы всегда можете обратиться к нам, для разработки любой
                        программы по парсингу. Parsingsite всегда рад работать над новыми решениями для Вашего бизнеса.
                    </div>
                    <div className={styles.lastCardButton}><Link href={CONTACTS}><Htag tag={'link'}>Написать нам</Htag></Link>
                    </div>
                </div>
            </div>
            <div className={styles.slider}>
                <CarouselComponent data={parserDesc} comp={'infoCard'} />
            </div>
            <div className={styles.parserExamples}>
                <div><Htag tag={'h2'}>Примеры парсера</Htag></div>
                <Suspense fallback={<Loader/>}>
                    <Example id={[2022,1167,268,1821]}/>
                </Suspense>
            </div>
        </div>
    );
};

export default Price;