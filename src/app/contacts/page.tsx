import React from "react";
import { MapComponent } from "@/app/contacts/_mapComponent";
import { BreadCrumbs } from "@/components/BreadCrumbs";
import { AI, CONTACTS, MAIN, OLD_URL, WP } from "@/const/routes";
import { Htag } from "@/components/Htag";
import styles from "./contacts.module.sass";
import Instagram from "../../../public/contactsIcons/ri_instagram-fill.svg";
import Facebook from "../../../public/contactsIcons/logos_facebook.svg";
import Whatsapp from "../../../public/contactsIcons/logos_whatsapp-icon.svg";
import Max from "../../../public/contactsIcons/max.svg";
import Telegram from "../../../public/contactsIcons/logos_telegram-icon.svg";
import Bot from "../../../public/contactsIcons/bot.svg";
import Message from "../../../public/contactsIcons/Component 1.svg";
import { CatalogForm } from "@/components/catalogForm";
import type { Metadata } from "next";
import { oauth } from "@/utils/oauth";
import Link from "next/link";
import { CrumbsType } from "@/types/types";

async function getDataPage() {
    const url = `${WP}/contacts`;

    const requestData = {
        url,
        method: "GET",
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: "no-cache",
        headers: {
            Authorization: headers["Authorization"],
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method: "GET",
    });

    return response.json();
}

const crumbs: CrumbsType[] = [
    { label: "Главная", url: MAIN },
    { label: "Контакты", url: CONTACTS },
];

export async function generateMetadata(): Promise<Metadata> {
    const dataPage = await getDataPage();
    const seo = dataPage[0].acf.seo;
    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        alternates: {
            canonical: `${OLD_URL}${CONTACTS}`,
        },
    };
}

const Contacts = async () => {
    // Получаем данные страницы контактов с сервера
    const dataPage = await getDataPage();
    // Извлекаем объект данных из ответа
    const data = await dataPage[0].acf;

    return (
        <div className={styles.container}>
            <div className={styles.crumbs}>
                {/* Хлебные крошки для навигации */}
                <BreadCrumbs data={crumbs} />
            </div>
            {/* Заголовок страницы */}
            <Htag tag={"h1"}>Контакты</Htag>
            <div className={styles.content}>
                <div className={styles.contacts}>
                    <div className={styles.title}>
                        {/* Заголовок блока контактов */}
                        <Htag tag={"h6"}>{data.title}</Htag>
                    </div>
                    <div className={styles.contactTable}>
                        {/* Блок с почтой */}
                        <div className={styles.item}>
                            <div className={styles.itemTitle}>
                                <Htag tag={"h7"}>ПОЧТА</Htag>
                            </div>
                           <div style={{display: 'flex', flexDirection: 'column'}} className={styles.itemText}>
                                <Link
                                        href={`mailto:${data.email}`}
                                    >
                                        {data.email}
                                </Link>
                                <Link
                                    href={`mailto:${data.email2}`}
                                >
                                    {data.email2}
                                </Link>
                           </div>
                        </div>
                        {/* Блок с названием компании */}
                        <div className={styles.item}>
                            <div className={styles.itemTitle}>
                                <Htag tag={"h7"}>НАЗВАНИЕ</Htag>
                            </div>
                            <div className={styles.itemText}>{data.name}</div>
                        </div>
                        {/* Блок с адресами */}
                        <div className={styles.item}>
                            <div className={styles.itemTitle}>
                                <Htag tag={"h7"}>АДРЕС</Htag>
                            </div>
                            <div className={styles.itemText}>
                                {data.address_ru}
                            </div>
                            <div className={styles.itemText}>
                                {data.address_by}
                            </div>
                        </div>
                        {/* Блок с телефонами */}
                        <div className={styles.item}>
                            <div className={styles.itemTitle}>
                                <Htag tag={"h7"}>ТЕЛЕФОН</Htag>
                            </div>
                            <div className={styles.itemText}>
                                <Link href={"tel:+7(989) 190-27-19"}>
                                    {data.phone_ru}
                                </Link>
                            </div>
                            <div className={styles.itemText}>
                                <Link href={"tel:+375(29) 377-88-53"}>
                                    {data.phone_by}
                                </Link>
                            </div>
                        </div>
                        {/* Блок с УНП */}
                        <div className={styles.item}>
                            <div className={styles.itemTitle}>
                                <Htag tag={"h7"}>УНП</Htag>
                            </div>
                            <div className={styles.itemText}>{data.unp}</div>
                        </div>
                        {/* Блок с мессенджерами */}
                        <div className={styles.item}>
                            <div className={styles.itemTitle}>
                                <Htag tag={"h7"}>МЕССЕНДЖЕРЫ</Htag>
                            </div>
                            <div className={styles.messages}>
                                {/* Ссылки на мессенджеры */}
                                <Link
                                    href={data.messengers.telegram}
                                    target="_blank"
                                >
                                    <Telegram className={styles.img} />
                                </Link>
                                <Link
                                    href={data.messengers.max}
                                    target="_blank"
                                >
                                    <Max className={styles.img} />
                                </Link>
                                <Link
                                    href={data.messengers.whatsapp}
                                    target="_blank"
                                >
                                    <Whatsapp className={styles.img} />
                                </Link>
                                <Link
                                    href={data.messengers.instagram}
                                    target="_blank"
                                >
                                    <Instagram className={styles.img} />
                                </Link>
                                <Link
                                    href={data.messengers.facebook}
                                    target="_blank"
                                >
                                    <Facebook className={styles.img} />
                                </Link>

                                {/* <Link href={data.messengers.bot} target="_blank"><Bot className={styles.img}/></Link> */}
                            </div>
                        </div>
                    </div>
                    <MapComponent />
                </div>
                <div className={styles.forms}>
                    <CatalogForm
                        title={"Остались вопросы? Напишите нам"}
                        component={"contacts"}
                        idTag={"contacts"}
                    />
                </div>
            </div>
        </div>
    );
};

export default Contacts;
