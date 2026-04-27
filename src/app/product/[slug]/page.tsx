import React, {Suspense} from 'react';
import {CATALOG, HOST, MAIN, OLD_URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from './productPage.module.sass';
import {BreadCrumbs} from "@/components/BreadCrumbs";
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";

import {TabPanel, TabView} from "primereact/tabview";
import dayjs from "dayjs";
import cn from "classnames";
import {Rating} from "primereact/rating";

import {CatalogForm} from "@/components/catalogForm";

import type {Metadata} from "next";
import {FormMenu} from "@/components/formMenu/formMenu";
import {Recomend} from "@/app/product/_recomend";
//import {FeedBackForm} from "@/app/product/_feedBackForm";
import {AutoTable} from "@/components/autoTable";
import {AUTOCATALOG} from "@/const/names";
import {CrumbsType} from "@/types/types";
import {headers} from "next/headers";
import Instagram from "../../../../public/contactsIcons/ri_instagram-fill.svg";
import Facebook from "../../../../public/contactsIcons/logos_facebook.svg";
import Whatsapp from "../../../../public/contactsIcons/logos_whatsapp-icon.svg";
import Max from "../../../../public/contactsIcons/max.svg";
import Telegram from "../../../../public/contactsIcons/logos_telegram-icon.svg";
import {LazyLoad} from "@/components/_lazyLoad";
import {ExampleWidget} from "@/app/product/_exampleWidget/exampleWidget";


const FeedBackForm = React.lazy(() =>
    import("@/app/product/_feedBackForm").then(module => ({default: module.FeedBackForm}))
)


async function getProduct(slug: string) {

    //const url = `http://192.168.0.200:5555/products?slug=${slug}`
    const url = `${HOST}/products?_fields=id,product_widget,name,slug,description,yoast_head_json.title,yoast_head_json.description,categories,tags,related_ids,upsell_ids,images,downloads,short_description&slug=${slug}`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    return response.json()
}

async function getReviews(id) {

    const url = `${HOST}/products/reviews?product=${id}`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    return response.json()
}

async function getAutoCatalog() {
    const url = `${WP}/autocatalog?acf_format=standard`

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

async function getOriginalCatalog() {
    const url = `${WP}/original-catalog?acf_format=standard`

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

async function getDataPageContacts() {

    const url = `${WP}/contacts`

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

export async function generateMetadata({params}: { params: { slug: string } }): Promise<Metadata> {
    const products = await getProduct(params.slug)
    const product = products[0]
    console.log(products[0].yoast_head_json)
    return {
        title: product.yoast_head_json.title,
        description: product.yoast_head_json.description,
        alternates: {
            canonical: `${OLD_URL}/product/${params.slug}`,
        },
    }
}

const Page = async ({params}: { params: { slug: string } }) => {

    // Получаем массив товаров по slug
    const products = await getProduct(params.slug)
    // Берём первый товар из массива
    const product = products[0]
    // Получаем отзывы для текущего товара
    const reviews = await getReviews(product.id)
    // Получаем данные страницы контактов с сервера
    //const dataPage = await getDataPageContacts()
    //const data = await dataPage[0].acf
    // Получаем предыдущий URL для хлебных крошек (если есть)
    const headersList = headers();
    const previousUrl = headersList.get('referer') || null;
    // Формируем хлебные крошки для навигации
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Портфолио', url: previousUrl || CATALOG},
        {label: product.name, url: ''},
    ]

    // Формируем HTML для короткого описания и полного описания товара
    const htmlText = <div dangerouslySetInnerHTML={{__html: product.short_description}}/>
    const htmlDesc = <div dangerouslySetInnerHTML={{__html: product.description}}/>
    // Собираем массив категорий товара
    const categories: { name: string, id: string }[] = []
    product.categories.forEach((el) => categories.push({name: el.name, id: el.id}))
    // Собираем массив тегов товара
    const tags: { name: string, id: string }[] = []
    product.tags.forEach((el) => tags.push({name: el.name, id: el.id}))

    // Получаем связанные товары (related) и upsell (рекомендуемые) — максимум 4
    const related = product.related_ids.slice(0, 4)
    const upsell = product.upsell_ids.slice(0, 4)

    // Если категория — автокаталог, получаем доп. контент автокаталога
    const autoContent = categories[0]?.name === AUTOCATALOG && await getAutoCatalog()
    // Фильтруем данные автокаталога по бренду товара
    // @ts-ignore
    const auto: any = autoContent[0]?.acf && Object.values(Object.values(autoContent[0]?.acf)[0]).filter((el: any) => {
        return el.brand === product.name
    })

    const htmlArticle = auto?.length ? <div dangerouslySetInnerHTML={{__html: auto[0]?.article}}/> : <div></div>

    const example = product.product_widget ? product.product_widget.split('comma') : null
    console.log(example)

    return (
        <div>
            <div className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.topSection}>
                        <div className={styles.topContent}>
                            <div className={styles.header}>
                                <div className={styles.bread}><BreadCrumbs data={crumbs}/></div>
                                <div className={styles.mainSection}>
                                    <div className={styles.imageBox}>
                                        <div className={styles.image}>
                                            <Image
                                                src={product.images[0]!.src}
                                                fill={true}
                                                sizes={''}
                                                alt="img"
                                                //className={styles.img}
                                                style={{objectFit: categories[0]?.name !== AUTOCATALOG ? 'cover' : 'contain'}}
                                                priority={true}
                                            />
                                        </div>
                                    </div>
                                    <div className={styles.content}>
                                        <div className={styles.text}>
                                            <div className={styles.title}><Htag tag={'h5'}>{product.name}</Htag></div>
                                            <div className={styles.shortDesc}>{htmlText}</div>
                                            <div className={styles.actionsBlock}>
                                                <div className={styles.leftActionsBlock}>
                                                    <div className={styles.categories}>
                                                        <Htag tag={'breadcrumbs'}>Категории:</Htag>
                                                        {product.categories.map((el) => {
                                                            return <div key={el.id} className={styles.items}>
                                                                <Link
                                                                    href={`/product-category/${el.slug}`}><Htag
                                                                    tag={'breadcrumbs'}>{el.name}</Htag></Link>
                                                            </div>
                                                        })}
                                                    </div>
                                                    <div className={styles.categories}>
                                                        <Htag tag={'breadcrumbs'}>Метки:</Htag>
                                                        <span style={{width: '15px'}}></span>
                                                        {product.tags.map((el) => {
                                                            return <div key={el.id} className={styles.items}>
                                                                <Link href={`/product-tag/${el.id}`}><Htag
                                                                    tag={'breadcrumbs'}>{el.name}</Htag></Link>
                                                            </div>
                                                        })}
                                                    </div>
                                                    <div className={styles.messages}>
                                                        {/*Ссылки на мессенджеры*/}
                                                        <Link href={'https://t.me/Parsingsiteru_bot'}
                                                              target="_blank"><Telegram
                                                            className={styles.img}/></Link>
                                                         <Link href={"https://max.ru/u/f9LHodD0cOLO3Dunv4eHrHpQ6eqPT4f_VG3yZHYM80JNFKVls8mTuEHnCgc"}
                                                              target="_blank"><Max
                                                            className={styles.img}/></Link>   
                                                        <Link href={'https://www.instagram.com/parsingsite.ru/'}
                                                              target="_blank"><Instagram
                                                            className={styles.img}/></Link>
                                                        <Link
                                                            href={'https://www.facebook.com/profile.php?id=100028632310964'}
                                                            target="_blank"><Facebook
                                                            className={styles.img}/></Link>
                                                        <Link href={'https://wa.me/375293778853'}
                                                              target="_blank"><Whatsapp
                                                            className={styles.img}/></Link>
                                                       
                                                        
                                                    </div>
                                                </div>
                                                {example && <div className={styles.rightActionsBlock}>
                                                    <ExampleWidget data={example}/>
                                                </div>}

                                            </div>
                                            {/*<div className={styles.messages}>
                                                <Link href={data.messengers.instagram} target="_blank"><Instagram
                                                    className={styles.img}/></Link>
                                                <Link href={data.messengers.facebook} target="_blank"><Facebook
                                                    className={styles.img}/></Link>
                                                <Link href={data.messengers.whatsapp} target="_blank"><Whatsapp
                                                    className={styles.img}/></Link>
                                                <Link href={data.messengers.bot} target="_blank"><Bot
                                                    className={styles.img}/></Link>
                                                <Link href={data.messengers.telegram} target="_blank"><Telegram
                                                    className={styles.img}/></Link>
                                            </div>*/}
                                        </div>
                                        <div className={styles.buttons}>
                                            {/* Кнопка для скачивания примера, если есть файл */}
                                            {
                                                product.downloads.length ?
                                                    <Link href={product.downloads[0].file} download={true}
                                                          className={styles.buttonLoad}>
                                                        <ButtonComponent apperance={'primary'} type={'submit'}
                                                                         size={'small'} mobileWidth={true}>
                                                            <Htag tag={'link'}>Скачать пример</Htag>
                                                        </ButtonComponent>
                                                    </Link> : <div></div>
                                            }

                                            {/* Форма заказа парсинга для текущего товара */}
                                            <div className={styles.buttonForm}>
                                                <FormMenu productName={product.name}/>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                                {/*<div className={styles.menu}>
                                <MenuItem href={`/catalogProducts/${id}/desc`} name={'Описание'} page={'desc'}/>
                                <MenuItem href={`/catalogProducts/${id}/reviews`} name={'Отзывы'} page={'reviews'}/>
                            </div>*/}
                            </div>
                            <div className={styles.pages}>
                                <TabView>
                                    {/* Вкладка с описанием товара */}
                                    <TabPanel header="Описание">
                                        <article className={styles.text}>
                                            {htmlDesc}
                                        </article>
                                        {/* Если категория автокаталог, выводим таблицы и статью */}
                                        {
                                            categories[0]?.name === AUTOCATALOG &&
                                            <div className={styles.cards}>
                                                {auto[0]?.items && Object.values(auto[0].items).map((el: any, index) => {
                                                    return <div key={index}><AutoTable data={el}/></div>
                                                })}
                                            </div>
                                        }
                                        {categories[0]?.name === AUTOCATALOG && <article className={styles.art}>
                                            {htmlArticle}
                                        </article>}
                                    </TabPanel>
                                    {/* Вкладка с отзывами */}
                                    <TabPanel header={`Отзывы(${reviews.length})`}>
                                        <div className={styles.reviews}>
                                            {
                                                reviews.length ?
                                                    <div className={styles.comments}>
                                                        {reviews.map((el) => {
                                                            return <div key={el.id} className={styles.item}>
                                                                <div className={styles.date}>
                                                                    {dayjs(el.date_created).format('DD MMMM YYYY')}
                                                                </div>
                                                                <div className={styles.name}>
                                                                    <Htag
                                                                        tag={'h7'}>{el.reviewer ? el.reviewer : 'Аноним'}</Htag>
                                                                </div>
                                                                <div className={styles.review}
                                                                     dangerouslySetInnerHTML={{__html: el.review}}/>
                                                                <div
                                                                    className={cn("card flex justify-content-center", styles.rate)}>
                                                                    <Rating value={el.rating} readOnly cancel={false}/>
                                                                </div>
                                                            </div>
                                                        })}
                                                    </div> :
                                                    <div className={styles.emptyText}>
                                                        На данный момент у нас нет отзывов, но вы можете поделиться
                                                        своим
                                                        мнением.<br/>
                                                        Ваш отзыв важен для нас. Пожалуйста, поделитесь своими
                                                        впечатлениями, и оставьте отзыв, чтобы помочь нам стать лучше.
                                                    </div>
                                            }
                                            <Suspense fallback={<div>...</div>}><FeedBackForm
                                                id={product.id}/></Suspense>
                                        </div>
                                    </TabPanel>
                                </TabView>
                            </div>
                        </div>
                        <div className={styles.post}>
                            <CatalogForm title={'Отправить заявку'} component={'catalog'} idTag={product.name}/>
                        </div>
                    </div>
                    {categories[0].name !== AUTOCATALOG && (
                        <div className={styles.bottomSection}>
                            <LazyLoad placeholder={<div className={styles.bottomSection}>
                                <div>Загрузка рекомендаций...</div>
                            </div>}>
                                <Recomend id={product.id} related={related} unsell={upsell}/>
                            </LazyLoad>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Page;
