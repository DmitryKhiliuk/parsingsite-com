import React from "react";
import styles from "./personalCard.module.sass";
import Image from "next/image";
import { Htag } from "@/components/Htag";
import Instagram from "../../../../public/contactsIcons/ri_instagram-fill.svg";
import Facebook from "../../../../public/contactsIcons/logos_facebook.svg";
import Whatsapp from "../../../../public/contactsIcons/logos_whatsapp-icon.svg";
import Telegram from "../../../../public/contactsIcons/logos_telegram-icon.svg";
import Bot from "../../../../public/contactsIcons/bot.svg";
import Message from "../../../../public/contactsIcons/Component 1.svg";
import Link from "next/link";

interface PersonalCardPropsType {
    id: number;
    url: string;
    name: string;
    desc: string;
    role: string;
    contacts: any;
}

export const PersonalCard = ({
    url,
    name,
    desc,
    role,
    contacts,
}: PersonalCardPropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.photo}>
                <Image
                    src={url}
                    fill={true}
                    alt="about"
                    className={styles.img}
                    quality={100}
                />
            </div>
            <div className={styles.name}>
                <Htag tag={"h6"}>{name}</Htag>
            </div>
            <div className={styles.desc}>{desc}</div>
            {contacts && (
                <div className={styles.messageBox}>
                    <a href={contacts.instagram}>
                        {role === "boss" && (
                            <Instagram className={styles.mes} />
                        )}
                    </a>
                    <a href={contacts.facebook}>
                        {role === "boss" && <Facebook className={styles.mes} />}
                    </a>
                    <a href={contacts.whatsapp}>
                        {(role === "boss" || role === "manager") && (
                            <Whatsapp className={styles.mes} />
                        )}
                    </a>
                    <a href={contacts.telegram}>
                        {(role === "boss" || role === "manager") && (
                            <Telegram className={styles.mes} />
                        )}
                    </a>
                    <a href={contacts.bot}>
                        {role === "programmer" && (
                            // <Telegram className={styles.mes} />
                            <div />
                        )}
                    </a>
                </div>
            )}
        </div>
    );
};
