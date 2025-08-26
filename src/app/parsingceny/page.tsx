import React, {Suspense} from 'react';
import styles from './price.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {AI, CONTACTS, HOST, MAIN, OLD_URL, PRICE, URL, WP} from "@/const/routes";
import {Htag} from "@/components/Htag";

import {Monitoring, monitoringDesc, parserDesc, Parsing, WEBPrice} from "@/data/price";
import {CatalogForm} from "@/components/catalogForm";
import Image from "next/image";
import {InfoCard} from "@/components/infoCard";
import Link from "next/link";

import {CarouselComponent} from "@/components/carouselComponent";
import type {Metadata} from "next";
import {Loader} from "@/components/loader/loader";
import {oauth} from "@/utils/oauth";
import {PriceServ} from "@/app/parsingceny/_priceServ";
import {Example} from "@/app/parsingceny/_example";
import {CrumbsType} from "@/types/types";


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

async function getDataPage() {

    const url = `${WP}/price-page`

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

async function getPricePage() {

    const url = `${URL}/graphql`


    const requestData = {
        url,
        method: 'POST',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));


    const query = `query PricePage {
                      pages (where: {id: 1343}) {
                        nodes {
                          seo {
                            metaDesc
                            title
                          }
                        }
                      }
                    }`

    // Получаем данные страницы с сервера (WordPress GraphQL)
    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/json"
        },
        method: "POST",
        body: JSON.stringify({
            query
        }),
    })

    // Преобразуем ответ в JSON
    const res = await response.json();

    // Возвращаем первую найденную страницу
    return res.data.pages.nodes[0];
}

// Генерируем SEO-метаданные для страницы "Цены"
export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo;
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${PRICE}`,
        },
    };
}

const Price = async () => {
    // Получаем данные страницы с сервера
    const dataPage = await getDataPage()
    const data = await dataPage[0].acf

    // Формируем массив предложений из блока данных
    const offers = Object.values(data.block_1)
    const dataOffers: any = offers.map((offer: any) => {
        return {title: offer.title, data: Object.values(offer.services)}
    })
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
                    {/*<PriceServ title={'Парсинг'} content={Parsing}/>
                    <PriceServ title={'Мониторинг'} content={Monitoring}/>
                    <PriceServ title={'Парсинг WEB-приложения'} content={WEBPrice}/>*/}
                    {
                        dataOffers.map((el, index) => {
                            return <PriceServ key={index} title={el.title} content={el.data}/>
                        })
                    }
                </div>
                <div className={styles.form}>
                    <div className={styles.info}>
                        <div className={styles.icon}>{icon}</div>
                        <div className={styles.infoText}>
                            <div className={styles.infoDesc}>Парсинг цена, складывается: из часа работы программиста и
                                проект-менеджера
                            </div>
                            <div className={styles.infoPrice}><Htag tag={'h7'}>{`Час работы ${data.price_work}`}</Htag></div>
                        </div>

                    </div>
                    <div className={styles.catalogForm}>
                        <CatalogForm title={'Отправить заявку'} component={'price'} idTag={'Цены'}/>
                    </div>
                </div>
            </div>
            <div className={styles.titleMob}><Htag tag={'h3'}>{data.block_2.title}</Htag></div>
            <div className={styles.monitoringDesc}>
                <div className={styles.firstCard}>
                    <Htag tag={'h3'}>{data.block_2.title}</Htag>
                    <div className={styles.firstText}>
                        {data.block_2.description}
                    </div>
                </div>
                {Object.values(data.block_2.content).map((el:any) => {
                    return <InfoCard key={el.id}
                                     id={el.id}
                                     title={el.title}
                                     text={el.text}
                                     type={'price'}
                                     image={<Image
                                         src={`/priceIcons/monitoring/${el.id}.svg`}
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
                <div className={styles.eiText}>
                    {data.price_desc}
                </div>
            </div>
            <div className={styles.titleParsingDesc}><Htag tag={'h3'}>Преимущество парсера на заказ</Htag></div>
            <div className={styles.parserDesc}>
                {Object.values(data.block_2.content).map((el:any) => {
                    return <InfoCard key={el.id}
                                     id={el.id}
                                     title={el.title}
                                     text={el.text}
                                     type={'price'}
                                     image={<Image
                                         src={`/priceIcons/parser/${el.id}.svg`}
                                         width={40}
                                         height={40}
                                         alt={el.title}
                                     />}
                    />
                })}
                <div className={styles.lastCard}>
                    <div className={styles.lastCardText}>Вы всегда можете обратиться к нам для разработки любой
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
                <div><Htag tag={'h2'}>Примеры парсеров</Htag></div>
                <Suspense fallback={<Loader/>}>
                    <Example id={[2022,1167,268,1821]}/>
                </Suspense>
            </div>
        </div>
    );
};

export default Price;