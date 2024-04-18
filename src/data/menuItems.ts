import {ABOUT, BLOG, CATALOG, CONTACTS, MAIN, MOBILE, MONIT, PARS, PRICE, WEB} from "@/const/routes";

interface LinksType {
    name: string,
    path: string,
}

export const links: LinksType[] = [
    {name: 'Главная', path: MAIN},
    {name: 'Услуги', path: '#'},
    {name: 'Цены', path: PRICE},
    {name: 'Каталог', path: `${CATALOG}/categories/all?per_page=9`},
    {name: 'О нас', path: ABOUT},
    {name: 'Контакты', path: CONTACTS},
]

export const linksFooter: LinksType[] = [
    {name: 'Главная', path: MAIN},
    {name: 'Услуги', path: '#'},
    {name: 'Цены', path: PRICE},
    {name: 'Каталог', path: `${CATALOG}/categories/all?per_page=9`},
    {name: 'О нас', path: ABOUT},
    {name: 'Блог', path: `${BLOG}/categories/all?per_page=9`},
]

export const dropDownLinks: LinksType[] = [
    {name: 'Парсинг сайтов', path: PARS},
    {name: 'Мониторинг цен', path: MONIT},
    {name: 'Парсинг мобильных приложений', path: MOBILE},
    {name: 'WEB-приложения', path: WEB},
]