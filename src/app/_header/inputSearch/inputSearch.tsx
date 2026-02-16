import React from 'react';
import {InputText} from "primereact/inputtext";
import 'primeicons/primeicons.css';
import styles from './input.Search.module.sass'
import Image from "next/image";
import useSWR, {Fetcher} from 'swr'
import {ABOUT, BLOG, CATALOG, CONTACTS, HOST, MAIN, PRICE, WP} from "@/const/routes";
import Link from "next/link";
import {Htag} from "@/components/Htag";

interface InputSearchPropsType {
    onClose: () => void
}

const fetcher: Fetcher<any[], string> = (...args) => fetch(...args).then((res) => res.json())

export const InputSearch = ({onClose}: InputSearchPropsType) => {

    const [request, setRequest] = React.useState<string | null>(null);

    const { data, error, isLoading } = useSWR(`${WP}/search?search=${request}&per_page=100`, fetcher)

    const close = <Image
        src="/icons/close.svg"
        width={24}
        height={24}
        alt="close"
    />

    const search = <Image
        src="/icons/searchInput.svg"
        width={24}
        height={24}
        alt="searchInput"
    />

    const onCloseHandler = () => {
        onClose()
    }

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setRequest(e.currentTarget.value)
    }

    let links: {name: string, href: string}[] = []

    const getLinks = () => {
        data&&data.forEach((el) => {
            // Добавляем ссылку для типа 'site'
            if (el.subtype === 'product') {
                links.push({name: el.title, href: el.url.replace('wp.', '')})
            }
            // Добавляем ссылку для типа 'post'
            if (el.subtype === 'post') {
                let arr: string[] = el.url.replace('wp.', '').split('/')
                arr.splice(4, 1)
                const link = arr.join('/')
                links.push({name: el.title, href: link})
            }
            // Добавляем ссылку для типа 'page'
            if (el.subtype === 'page') {
                // Для каждой страницы по id формируем правильный href
                if (el.id === 1343) links.push({name: el.title, href: PRICE})
                if (el.id === 216) links.push({name: el.title, href: BLOG})
                if (el.id === 204) links.push({name: el.title, href: CATALOG})
                if (el.id === 119) links.push({name: el.title, href: CONTACTS})
                if (el.id === 118) links.push({name: el.title, href: ABOUT})
                // Если id не совпадает — добавляем ссылку на главную
                else links.push({name: el.name, href: MAIN})
            }
        })
        // Возвращаем массив ссылок для рендера
        return links
    }

    getLinks()

    return (
        <div className={styles.main}>
            {/* Блок поиска */}
            <div>
                {search}
            </div>
            {/* Поле ввода запроса */}
            <InputText placeholder="Введите ваш запрос и нажмите Enter" className={styles.input}
                       onChange={onChangeHandler}/>
            {/* Кнопка закрытия поиска */}
            <div onClick={onClose} style={{cursor: "pointer"}}>
                {close}
            </div>
            {/* Ссылки по результатам поиска */}
            {data && <ol className={styles.searchLinks} style={{display: data.length ? 'block' : 'none'}}>
                {links.map((el) => {
                    return <li className={styles.item} key={el.href} >
                        <Link onClick={onCloseHandler} href={el.href}><Htag tag={'link'}>{el.name}</Htag></Link>
                    </li>
                })}
            </ol>}
        </div>
    );
};
