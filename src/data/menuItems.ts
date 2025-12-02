import {
    ABOUT, AI,
    BLOG, CASES,
    CATALOG,
    CONTACTS,
    FINANCE,
    MAIN,
    MOBILE,
    MONIT,
    PARS, PARTS,
    PRICE,
    PRIVATE,
    PROFILE, SUPPORT,
    WEB
} from "@/const/routes";

interface LinksType {
    name: string,
    path: string,
}

export const links: LinksType[] = [
    {name: 'Главная', path: MAIN},
    {name: 'Услуги', path: '#'},
    {name: 'Цены', path: PRICE},
    {name: 'Портфолио', path: CATALOG},
    {name: 'Кейсы', path: CASES},
    {name: 'О нас', path: ABOUT},
    {name: 'Блог', path: BLOG},
    {name: 'Контакты', path: CONTACTS},
    /*{name: 'Клиентам', path: PRIVATE},*/
]

export const linksFooter: LinksType[] = [
    {name: 'Главная', path: MAIN},
    {name: 'Услуги', path: '#'},
    {name: 'Цены', path: PRICE},
    {name: 'Портфолио', path: CATALOG},
    {name: 'Кейсы', path: CASES},
    {name: 'О нас', path: ABOUT},
    {name: 'Блог', path: `${BLOG}/categories/all?per_page=9`},
]

export const dropDownLinks: LinksType[] = [
    {name: 'Парсинг сайтов', path: PARS},
    {name: 'Мониторинг цен', path: MONIT},
    {name: 'Парсинг мобильных приложений', path: MOBILE},
    {name: 'WEB-приложения', path: WEB},
    {name: 'Искусственный интеллект', path: AI},
    {name: 'Проценка автозапчастей', path: PARTS},
]

export const privateLinks = [
    {name: 'Профиль', path: PROFILE},
    {name: 'Финансы', path: FINANCE},
    {name: 'Поддержка', path: SUPPORT},
]