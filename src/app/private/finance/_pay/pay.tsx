'use client'
import React, {useState} from 'react';
import styles from './pay.module.sass'
import {PayForm} from "@/app/private/finance/_payForm";
import {PayCard} from "@/app/private/finance/_payCard";

const payCards = [
    {title: 'Карта', url: '/fin/cards.png', id: 'card'},
    {title: 'Иностранная карта', url: '/fin/mir.svg', id: 'foreign'},
    {title: 'Крипта', url: '/fin/crypto.png', id: 'crypto'},
    {title: 'Счет-фактура', url: '/fin/invoice.png', id: 'invoice'},
]
export const Pay = () => {

    const [active, setActive] = useState('')

    const onClickHandler = (id: string) => {
        setActive(id)
    }

    return (
        <div>
            <div className={styles.form}>
                <PayForm active={active}/>
            </div>
            <div className={styles.cards} >
                {payCards.map((el) => <div key={el.id} onClick={() => onClickHandler(el.id)}><PayCard key={el.id} title={el.title} url={el.url} active={el.id === active}/></div>)}
            </div>
        </div>
    );
};

