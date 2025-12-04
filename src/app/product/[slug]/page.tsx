import React, { Suspense } from 'react';
import { CATALOG, HOST, MAIN, OLD_URL, WP } from "@/const/routes";
import { oauth } from "@/utils/oauth";
import styles from './productPage.module.sass';
import { BreadCrumbs } from "@/components/BreadCrumbs";
import Image from "next/image";
import { Htag } from "@/components/Htag";
import Link from "next/link";
import { ButtonComponent } from "@/components/button";

import { TabPanel, TabView } from "primereact/tabview";
import dayjs from "dayjs";
import cn from "classnames";
import { Rating } from "primereact/rating";

import { CatalogForm } from "@/components/catalogForm";

import type { Metadata } from "next";
import { FormMenu } from "@/components/formMenu/formMenu";
import { Recomend } from "@/app/product/_recomend";
import { FeedBackForm } from "@/app/product/_feedBackForm";
import { AutoTable } from "@/components/autoTable";
import { AUTOCATALOG } from "@/const/names";
import { CrumbsType } from "@/types/types";
import { headers } from "next/headers";

import Instagram from "../../../../public/contactsIcons/ri_instagram-fill.svg";
import Facebook from "../../../../public/contactsIcons/logos_facebook.svg";
import Whatsapp from "../../../../public/contactsIcons/logos_whatsapp-icon.svg";
import Bot from "../../../../public/contactsIcons/bot.svg";
import Telegram from "../../../../public/contactsIcons/logos_telegram-icon.svg";


// -------------------------
// UNIVERSAL AUTHORIZED FETCH
// -------------------------
async function authorizedFetch(url: string) {
    const requestData = { url, method: "GET" };
    const oauthHeaders = oauth.toHeader(oauth.authorize(requestData));

    const res = await fetch(url, {
        headers: {
            Authorization: oauthHeaders["Authorization"],
            "Content-Type": "application/x-www-form-urlencoded",
        },
        cache: "no-cache",
    });
    return res.json();
}

// -------------------------
// API CALLS
// -------------------------
const getProduct = (slug: string) =>
    authorizedFetch(`${HOST}/products?slug=${slug}`);

const getReviews = (id: number) =>
    authorizedFetch(`${HOST}/products/reviews?product=${id}`);

const getAutoCatalog = () =>
    authorizedFetch(`${WP}/autocatalog?acf_format=standard`);

const getOriginalCatalog = () =>
    authorizedFetch(`${WP}/original-catalog?acf_format=standard`);

const getDataPageContacts = () =>
    authorizedFetch(`${WP}/contacts`);


// -------------------------
// SEO METADATA
// -------------------------
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const products = await getProduct(params.slug);
    const product = products[0];

    return {
        title: product.yoast_head_json.title,
        description: product.yoast_head_json.description,
        alternates: {
            canonical: `${OLD_URL}/product/${params.slug}`,
        },
    };
}


// -------------------------
// PAGE COMPONENT
// -------------------------
const Page = async ({ params }: { params: { slug: string } }) => {

    // --- 1. Получаем товар ---
    const products = await getProduct(params.slug);
    const product = products[0];

    // --- 2. Параллельно загружаем остальные данные ---
    const [reviews, contactsPage, autoCatalog, originalCatalog] = await Promise.all([
        getReviews(product.id),
        getDataPageContacts(),
        getAutoCatalog(),
        getOriginalCatalog(),
    ]);

    const contacts = contactsPage[0]?.acf;

    // --- 3. Referer для хлебных крошек ---
    const headersList = headers();
    const previousUrl = headersList.get("referer") || null;

    const crumbs: CrumbsType[] = [
        { label: "Главная", url: MAIN },
        { label: "Портфолио", url: previousUrl || CATALOG },
        { label: product.name, url: "" },
    ];

    // --- 4. Категории и теги ---
    const categories = product.categories;
    const tags = product.tags;

    // --- 5. Related и Upsell ---
    const related = product.related_ids?.slice(0, 4) || [];
    const upsell = product.upsell_ids?.slice(0, 4) || [];

    // --- 6. Проверка автокаталога ---
    const isAuto = categories[0]?.name === AUTOCATALOG;

    let auto: any = null;
    if (isAuto && autoCatalog?.[0]?.acf) {
        const values = Object.values(Object.values(autoCatalog[0].acf)[0]!);
        auto = values.filter((el: any) => el.brand === product.name);
    }

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    <div className={styles.topContent}>
                        <div className={styles.header}>
                            <div className={styles.bread}>
                                <BreadCrumbs data={crumbs} />
                            </div>

                            <div className={styles.mainSection}>
                                {/* --- Изображение --- */}
                                <div className={styles.imageBox}>
                                    <div className={styles.image}>
                                        <Image
                                            src={product.images[0]!.src}
                                            fill
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                            alt={product.name}
                                            style={{
                                                objectFit: isAuto ? "contain" : "cover",
                                            }}
                                            priority
                                        />
                                    </div>
                                </div>

                                {/* --- Контент --- */}
                                <div className={styles.content}>
                                    <div className={styles.text}>
                                        <div className={styles.title}>
                                            <Htag tag="h5">{product.name}</Htag>
                                        </div>

                                        {/* Короткое описание */}
                                        <div
                                            className={styles.shortDesc}
                                            dangerouslySetInnerHTML={{ __html: product.short_description }}
                                        />

                                        {/* Категории */}
                                        <div className={styles.categories}>
                                            <Htag tag="breadcrumbs">Категории:</Htag>
                                            {categories.map(el => (
                                                <div key={el.id} className={styles.items}>
                                                    <Link href={`/product-category/${el.slug}`}>
                                                        <Htag tag="breadcrumbs">{el.name}</Htag>
                                                    </Link>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Теги */}
                                        <div className={styles.categories}>
                                            <Htag tag="breadcrumbs">Метки:</Htag>
                                            <span style={{ width: 15 }} />
                                            {tags.map(el => (
                                                <div key={el.id} className={styles.items}>
                                                    <Link href={`/product-tag/${el.id}`}>
                                                        <Htag tag="breadcrumbs">{el.name}</Htag>
                                                    </Link>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Мессенджеры */}
                                        <div className={styles.messages}>
                                            <Link href={contacts.messengers.instagram} target="_blank"><Instagram /></Link>
                                            <Link href={contacts.messengers.facebook} target="_blank"><Facebook /></Link>
                                            <Link href={contacts.messengers.whatsapp} target="_blank"><Whatsapp /></Link>
                                            <Link href={contacts.messengers.bot} target="_blank"><Bot /></Link>
                                            <Link href={contacts.messengers.telegram} target="_blank"><Telegram /></Link>
                                        </div>
                                    </div>

                                    {/* --- Кнопки --- */}
                                    <div className={styles.buttons}>
                                        {/* Скачать пример */}
                                        {product.downloads?.length > 0 && (
                                            <Link
                                                href={product.downloads[0].file}
                                                download
                                                className={styles.buttonLoad}
                                            >
                                                <ButtonComponent apperance="primary" type="submit" size="small">
                                                    <Htag tag="link">Скачать пример</Htag>
                                                </ButtonComponent>
                                            </Link>
                                        )}

                                        {/* Форма */}
                                        <div className={styles.buttonForm}>
                                            <FormMenu productName={product.name} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* --- Вкладки (Описание / Отзывы) --- */}
                        <div className={styles.pages}>
                            <TabView>
                                {/* Описание */}
                                <TabPanel header="Описание">
                                    <article
                                        className={styles.text}
                                        dangerouslySetInnerHTML={{ __html: product.description }}
                                    />

                                    {/* Автокаталог – таблицы */}
                                    {isAuto && auto?.[0]?.items && (
                                        <div className={styles.cards}>
                                            {Object.values(auto[0].items).map((el: any, index) => (
                                                <div key={index}><AutoTable data={el} /></div>
                                            ))}
                                        </div>
                                    )}

                                    {/* Автокаталог – статья */}
                                    {isAuto && auto?.[0]?.article && (
                                        <article
                                            className={styles.art}
                                            dangerouslySetInnerHTML={{ __html: auto[0].article }}
                                        />
                                    )}
                                </TabPanel>

                                {/* Отзывы */}
                                <TabPanel header={`Отзывы(${reviews.length})`}>
                                    <div className={styles.reviews}>
                                        {reviews.length ? (
                                            <div className={styles.comments}>
                                                {reviews.map(el => (
                                                    <div key={el.id} className={styles.item}>
                                                        <div className={styles.date}>
                                                            {dayjs(el.date_created).format("DD MMMM YYYY")}
                                                        </div>
                                                        <div className={styles.name}>
                                                            <Htag tag="h7">{el.reviewer || "Аноним"}</Htag>
                                                        </div>
                                                        <div
                                                            className={styles.review}
                                                            dangerouslySetInnerHTML={{ __html: el.review }}
                                                        />
                                                        <div className={cn("card flex justify-content-center", styles.rate)}>
                                                            <Rating value={el.rating} readOnly cancel={false} />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className={styles.emptyText}>
                                                На данный момент у нас нет отзывов, но вы можете поделиться своим мнением.
                                                <br />
                                                Ваш отзыв важен для нас. Пожалуйста, оставьте отзыв, чтобы помочь нам стать лучше.
                                            </div>
                                        )}

                                        <FeedBackForm id={product.id} />
                                    </div>
                                </TabPanel>
                            </TabView>
                        </div>
                    </div>

                    {/* Правая форма */}
                    <div className={styles.post}>
                        <CatalogForm title="Отправить заявку" component="catalog" idTag={product.name} />
                    </div>
                </div>

                {/* Рекомендации */}
                {!isAuto && (
                    <div className={styles.bottomSection}>
                        <Suspense fallback={null}>
                            <Recomend id={product.id} related={related} unsell={upsell} />
                        </Suspense>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Page;
