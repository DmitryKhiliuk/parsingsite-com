import {ABOUT, CATALOG, CONTACTS, MAIN, MOBILE, MONIT, PARS, PRICE, WEB} from "@/const/routes";

interface LinksType {
    name: string,
    path: string | {pathname: string, query: any},
}

export const links: LinksType[] = [
    {name: 'Главная', path: MAIN},
    {name: 'Услуги', path: '#'},
    {name: 'Цены', path: PRICE},
    {name: 'Каталог', path: `${CATALOG}/categories/all?per_page=9`},
    {name: 'О нас', path: ABOUT},
    {name: 'Контакты', path: CONTACTS},
]

export const dropDownLinks: LinksType[] = [
    {name: 'Парсинг сайтов', path: PARS},
    {name: 'Мониторинг цен', path: MONIT},
    {name: 'Парсинг мобильных приложений', path: MOBILE},
    {name: 'WEB-приложения', path: WEB},
]