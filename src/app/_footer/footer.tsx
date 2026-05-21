import React, {Suspense} from 'react';
import styles from './footer.module.sass'
import {Logo} from "@/app/_header/logo";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {dropDownLinks, linksFooter} from "@/data/menuItems";
import cn from "classnames";
import {Accordion, AccordionTab} from "primereact/accordion";
import {WarningCookies} from "@/components/warningCookies";
import {CONTACTS} from "@/const/routes";
import {FooterFeedbackProvider, FooterRatingLink} from "@/app/_footer/footerFeedback";

// Компонент Footer отвечает за вывод подвала сайта
const contacts = ['info@parsingsite.ru', '+7(989)190-27-19', 'Россия, г. Москва, Ленинский пр-кт д 64/2 - 146']

const Footer = () => {
    return (
        <Suspense>
            <FooterFeedbackProvider>
        <footer className={styles.main} id={'footer'}>
            <div className={styles.container}>
                <div className={styles.logoBox}>
                    {/* Логотип и переход на главную */}
                    <Link href={'/'}><Logo size={'large'}/></Link>
                    <div className={styles.mobile}>
                        {/* Аккордеон для мобильного меню */}
                        <Accordion>
                            <AccordionTab
                                header={<div className={styles.header}><Htag tag={'h5'}>МЕНЮ</Htag></div>}>
                                <ol className={styles.listMob}>
                                    {/* Ссылки меню для мобильной версии */}
                                    {linksFooter.map((el) => {
                                        return <li key={el.name} className={styles.itemMob}><Link
                                            href={el.path}>{el.name}</Link></li>
                                    })}
                                </ol>
                            </AccordionTab>
                            <AccordionTab className={styles.acc}
                                          header={<div className={styles.header}><Htag tag={'h5'}>УСЛУГИ</Htag></div>}>
                                <ol className={styles.listMob}>
                                    {/* Ссылки услуг для мобильной версии */}
                                    {dropDownLinks.map((el) => {
                                        return <li key={el.name} className={styles.itemMob}><Link
                                            href={el.path}>{el.name}</Link></li>
                                    })}
                                </ol>
                            </AccordionTab>
                            <AccordionTab className={styles.acc}
                                header={<div className={styles.header}><Htag tag={'h5'}>КОНТАКТЫ</Htag></div>}>
                                <ol className={styles.listMob}>
                                    {/* Контактные данные для мобильной версии */}
                                    {contacts.map((el) => {
                                        return <li key={el} className={styles.itemMob}><Link href={'#'}>{el}</Link></li>
                                    })}
                                </ol>
                            </AccordionTab>
                        </Accordion>
                        <div className={styles.linkMob}>
                            <div className={styles.linkRow}>
                                <Link href={CONTACTS} className={styles.footerLink}><Htag tag="link">Написать нам</Htag></Link>
                                <FooterRatingLink/>
                            </div>
                        </div>
                    </div>
                    {/* Копирайт */}
                    <p>© parsingsite.ru — Парсинг сайтов и мониторинг цен</p>
                </div>
                <div className={cn(styles.box, styles.menuBox)}>
                <Htag tag={'h5'}>МЕНЮ</Htag>
                    <ol className={styles.list}>
                        {linksFooter.map((el) => {
                            return <li key={el.name} className={styles.item}><Link href={el.path}>{el.name}</Link></li>
                        })}
                    </ol>
                </div>
                <div className={cn(styles.box, styles.servicesBox)}>
                    {/* Блок услуг для десктопа */}
                    <Htag tag={'h5'}>УСЛУГИ</Htag>
                    <ol className={styles.list}>
                        {dropDownLinks.map((el) => {
                            return <li key={el.name} className={styles.item}><Link href={el.path}>{el.name}</Link></li>
                        })}
                    </ol>
                </div>
                <div className={cn(styles.box, styles.contactsBox)}>
                    {/* Блок контактов для десктопа */}
                    <Htag tag={'h5'}>КОНТАКТЫ</Htag>
                    <ol className={styles.list}>
                        {contacts.map((el) => {
                            return <li key={el} className={styles.item}><Link href={'#'}>{el}</Link></li>
                        })}
                    </ol>
                    <div style={{marginTop: 10}}><WarningCookies text={'Политика конфиденциальности'}/></div>
                    <div style={{marginTop: 10}}><WarningCookies text={'Договор-оферта'} type={'contract'}/></div>
                    <div className={styles.link}>
                        <div className={styles.linkRow}>
                            <Link href={CONTACTS} className={styles.footerLink}><Htag tag="link">Написать нам</Htag></Link>
                            <FooterRatingLink/>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
            </FooterFeedbackProvider>
        </Suspense>
    );
};

export default Footer;