import React from 'react';
import styles from './personalCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Instagram from '../../../../public/contactsIcons/ri_instagram-fill.svg'
import Facebook from '../../../../public/contactsIcons/logos_facebook.svg'
import Whatsapp from '../../../../public/contactsIcons/logos_whatsapp-icon.svg'
import Telegram from '../../../../public/contactsIcons/logos_telegram-icon.svg'
import Message from '../../../../public/contactsIcons/Component 1.svg'

interface PersonalCardPropsType {
    id: number
    url: string
    name: string
    desc: string

}

export const PersonalCard = ({url, name, desc}:PersonalCardPropsType) => {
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
            <div className={styles.name}><Htag tag={'h6'}>{name}</Htag></div>
            <div className={styles.desc}>{desc}</div>
            <div className={styles.messageBox}>
                <Instagram className={styles.mes}/>
                <Facebook className={styles.mes}/>
                <Whatsapp className={styles.mes}/>
                <Telegram className={styles.mes}/>
                <Message className={styles.mes}/>
            </div>
        </div>
    );
};

