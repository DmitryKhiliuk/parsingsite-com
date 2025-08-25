import React from 'react';
import styles from './footer.module.sass'
import {Logo} from "@/app/_header/logo";
import {Htag} from "@/components/Htag";
import {list} from "postcss";
import Link from "next/link";
import {dropDownLinks, links, linksFooter} from "@/data/menuItems";
import cn from "classnames";
import {Accordion, AccordionTab} from "primereact/accordion";
import {BLOG, CONTACTS} from "@/const/routes";
import {WarningCookies} from "@/components/warningCookies";

const contacts = ['info@parsingsite.ru', '+7(989)190-27-19', 'Россия, г. Москва, Ленинский пр-кт д 64/2 - 146']

const Footer = () => {
    return (
        <footer className={styles.main} id={'footer'}>
            <div className={styles.container}>
                <div className={styles.logoBox}>
                    <Link href={'/'}><Logo size={'large'}/></Link>
                    <div className={styles.mobile}>
                        <Accordion>
                            <AccordionTab
                                header={<div className={styles.header}><Htag tag={'h5'}>МЕНЮ</Htag></div>}>
                                <ol className={styles.listMob}>
                                    {linksFooter.map((el) => {
                                        return <li key={el.name} className={styles.itemMob}><Link
                                            href={el.path}>{el.name}</Link></li>
                                    })}
                                </ol>
                            </AccordionTab>
                            <AccordionTab className={styles.acc}
                                          header={<div className={styles.header}><Htag tag={'h5'}>УСЛУГИ</Htag></div>}>
                                <ol className={styles.listMob}>
                                    {dropDownLinks.map((el) => {
                                        return <li key={el.name} className={styles.itemMob}><Link
                                            href={el.path}>{el.name}</Link></li>
                                    })}
                                </ol>
                            </AccordionTab>
                            <AccordionTab className={styles.acc}
                                header={<div className={styles.header}><Htag tag={'h5'}>КОНТАКТЫ</Htag></div>}>
                                <ol className={styles.listMob}>
                                    {contacts.map((el) => {
                                        return <li key={el} className={styles.itemMob}><Link href={'#'}>{el}</Link></li>
                                    })}
                                </ol>
                            </AccordionTab>
                        </Accordion>
                        <div className={styles.linkMob}>
                            <Link href={'#'}><Htag tag={'link'}>Написать нам</Htag></Link>
                        </div>
                    </div>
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
                    <Htag tag={'h5'}>УСЛУГИ</Htag>
                    <ol className={styles.list}>
                        {dropDownLinks.map((el) => {
                            return <li key={el.name} className={styles.item}><Link href={el.path}>{el.name}</Link></li>
                        })}
                    </ol>
                </div>
                <div className={cn(styles.box, styles.contactsBox)}>
                    <Htag tag={'h5'}>КОНТАКТЫ</Htag>
                    <ol className={styles.list}>
                        {contacts.map((el) => {
                            return <li key={el} className={styles.item}><Link href={'#'}>{el}</Link></li>
                        })}
                    </ol>
                    <div style={{marginTop: 10}}><WarningCookies text={'Политика конфиденциальности'}/></div>
                    <div style={{marginTop: 10}}><WarningCookies text={'Договор-оферта'} type={'contract'}/></div>
                    <div className={styles.link}>
                        <Link href={CONTACTS}><Htag tag={'link'}>Написать нам</Htag></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;