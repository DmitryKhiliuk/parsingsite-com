// Компонент Messenger: выводит список мессенджеров с иконками и ссылками
import React from "react";
import styles from "./messenger.module.sass";
import Image from "next/image";
import Link from "next/link";
import { WP } from "@/const/routes";
import { oauth } from "@/utils/oauth";

async function getDataPage() {
    const url = `${WP}/contacts`;

    const requestData = {
        url,
        method: "GET",
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers["Authorization"],
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method: "GET",
    });

    return response.json();
}

const Messenger = async () => {
    // Получаем данные страницы контактов с сервера
    const dataPage = await getDataPage();
    // Извлекаем объект данных из ответа
    const data = await dataPage[0].acf;

    const addressForMessenger = [
        {
            name: "telegram",
            src: "/messIcons/teleg.svg",
            href: data.messengers.telegram,
        },
        {
            name: "max",
            src: "/messIcons/max.svg",
            href:
                data.messengers.max ||
                "https://max.ru/u/f9LHodD0cOLO3Dunv4eHrHpQ6eqPT4f_VG3yZHYM80JNFKVls8mTuEHnCgc",
        },
        {
            name: "whatsapp",
            src: "/messIcons/whats.svg",
            href: data.messengers.whatsapp,
        },
        //{ name: "bot", src: "/messIcons/bot2.svg", href: data.messengers.bot },
        {
            name: "instagram",
            src: "/messIcons/insta.svg",
            href: data.messengers.instagram,
        },
        {
            name: "facebook",
            src: "/messIcons/facebook.svg",
            href: data.messengers.facebook,
        },
    ];
    return (
        // Список мессенджеров
        <ol className={styles.main}>
            {addressForMessenger.map((el) => {
                return (
                    <li className={styles.item} key={el.name}>
                        {/* Ссылка на мессенджер с иконкой */}
                        <Link
                            href={el.href}
                            className={styles.link}
                            target={"_blank"}
                        >
                            <Image
                                src={el.src}
                                fill={true}
                                alt={el.name}
                                className={styles.img}
                            />
                        </Link>
                    </li>
                );
            })}
        </ol>
    );
};
export default Messenger;
