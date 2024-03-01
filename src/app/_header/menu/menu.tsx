import * as React from 'react';
import styles from './menu.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";

export const Menu = () => {

    const separate = <Image
        src="/icons/separLine.svg"
        width={2}
        height={15}
        alt="separIcon"
    />

    const drop = <Image
        src="/icons/dropBlackIcon.svg"
        width={24}
        height={24}
        alt="dropIcon"
    />

    const names: string[] = ['Главная', 'Услуги', 'Цены', 'Каталог', 'О нас', 'Контакты']

    const items = names.map((name, index) => {
        if (name === 'Услуги') {
            return <li key={index} className={styles.item}>
                <span className={styles.itemDrop}>
                    <Htag tag={'p'}>Услуги</Htag>
                    <span>{drop}</span>
                </span>
                <span>{separate}</span>
            </li>
        }
        if (index === names.length-1) {
            return <li key={index} className={styles.item}><Htag tag={'p'}>{name}</Htag></li>
        }
        return <li key={index} className={styles.item}><Htag tag={'p'}>{name}</Htag><span>{separate}</span></li>
    })


    return (

        <div className={styles.menu}>
            <ol className={styles.list}>
                {items}
            </ol>
        </div>

    );
};

