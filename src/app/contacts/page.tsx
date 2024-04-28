import React from 'react';
import {MapComponent} from "@/app/contacts/_mapComponent";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {CONTACTS, MAIN} from "@/const/routes";
import {Htag} from "@/components/Htag";
import styles from './contacts.module.sass'
import Instagram from '../../../public/contactsIcons/ri_instagram-fill.svg'
import Facebook from '../../../public/contactsIcons/logos_facebook.svg'
import Whatsapp from '../../../public/contactsIcons/logos_whatsapp-icon.svg'
import Telegram from '../../../public/contactsIcons/logos_telegram-icon.svg'
import Message from '../../../public/contactsIcons/Component 1.svg'
import {CatalogForm} from "@/components/catalogForm";
import type {Metadata} from "next";


const crumbs: CrumbsType[] = [
    {label: 'Главная', url: MAIN},
    {label: 'Контакты', url: CONTACTS},
]


export const metadata: Metadata = {
    title: "Контакты",
    description: "Контакты - . Парсинг сайтов .Заказать парсинг сайтов, товаров. Получение и обновление данных в Excel формате.",
};

const Contacts = () => {



    return (
        <div className={styles.container}>
            <div className={styles.crumbs}>
                <BreadCrumbs data={crumbs}/>
            </div>
            <Htag tag={'h1'}>Контакты</Htag>
            <div className={styles.content}>
                <div className={styles.contacts}>
                    <div className={styles.title}>
                        <Htag tag={'h6'}>МЫ РАДЫ ПОМОЧЬ С ВОПРОСАМИ, КАСАЮЩИХСЯ НАШИХ УСЛУГ И ПРОДУКТОВ</Htag>
                    </div>
                    <div className={styles.contactTable}>
                        <div className={styles.item}>
                            <div className={styles.itemTitle}><Htag tag={'h7'}>ПОЧТА</Htag></div>
                            <div className={styles.itemText}>info@parsingsite.ru</div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.itemTitle}><Htag tag={'h7'}>НАЗВАНИЕ</Htag></div>
                            <div className={styles.itemText}>ЧТУП ВараниСтройМаркет</div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.itemTitle}><Htag tag={'h7'}>АДРЕС</Htag></div>
                            <div className={styles.itemText}>Россия, г. Москва, Ленинский пр-кт д 64/2 - 146</div>
                            <div className={styles.itemText}>Республика Беларусь, г. Брест, ул Янки
                                Купалы д 136</div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.itemTitle}><Htag tag={'h7'}>ТЕЛЕФОН</Htag></div>
                            <div className={styles.itemText}>+7(989) 190-27-19</div>
                            <div className={styles.itemText}>+375 (29) 377-88-53</div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.itemTitle}><Htag tag={'h7'}>УНП</Htag></div>
                            <div className={styles.itemText}>591007296</div>
                        </div>
                        <div className={styles.item}>
                            <div className={styles.itemTitle}><Htag tag={'h7'}>МЕССЕНДЖЕРЫ</Htag></div>
                            <div className={styles.messages}>
                                <Instagram className={styles.img}/>
                                <Facebook className={styles.img}/>
                                <Whatsapp className={styles.img}/>
                                <Telegram className={styles.img}/>
                            </div>
                        </div>
                    </div>
                    <MapComponent/>
                </div>
                <div className={styles.forms}>
                    <CatalogForm title={'Остались вопросы? Напишите нам'} component={'contacts'} idTag={'contacts'}/>
                </div>
            </div>
        </div>
    );
};

export default Contacts;