import React from 'react';
import styles from './applying.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import Image from "next/image";
import {parserUsing} from "@/data/parserService";
import {ApplyingItem} from "@/app/(services)/servicesParsing/_applying/applyingItem";
import {CONTACTS, PRICE} from "@/const/routes";
import cn from "classnames";

// Тип пропсов для компонента секции применения парсинга
interface ApplyingInterface {
    data: any
}

// Иконка для блока предупреждения
const icon = <Image
    src="/icons/warningCircle.svg"
    width={24}
    height={24}
    alt="icon"
/>

export const Applying = ({data}:ApplyingInterface) => {
    return (
        // Основная секция применения парсинга
        <section className={styles.main}>
            <div className={styles.leftBlock}>
                <div className={styles.subBlock}>
                    {/* Заголовок секции */}
                    <div className={styles.title}>
                        <Htag tag={'h2'}>{data.title}</Htag>
                    </div>
                    {/* Кнопки для связи и перехода к ценам */}
                    <div className={styles.buttons}>
                        <Link className={styles.button} href={CONTACTS}>
                            <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}><Htag tag={'link'}>Связаться
                                с нами</Htag></ButtonComponent>
                        </Link>
                        <div className={styles.link}>
                            <Link href={PRICE}><Htag tag={'link'}>Узнать цены</Htag></Link>
                        </div>
                    </div>
                </div>
                {/* Блок с предупреждением о злоупотреблении парсингом */}
                <div className={styles.extraInfo}>
                    <div className={styles.eiIcon}>{icon}</div>
                    <div className={styles.eiDesc}>
                        <div className={styles.eiTitle}><Htag tag={'h7'}>Злоупотребление парсингом</Htag></div>
                        <div className={styles.eiText}>Неправомерное использование парсинга, например, для организации
                            DDOS-атак, является незаконным. Важно принимать меры защиты от таких атак.
                        </div>
                    </div>
                </div>
            </div>
            {/* Правая часть: список вариантов применения парсинга */}
            <div className={styles.rightBlock}>
                {Object.values(data.items).map((el: any) => {
                    return <ApplyingItem key={el.id} id={el.id} title={el.title} desc={el.text}/>
                })}
            </div>
            {/* Кнопки для мобильных устройств */}
            <div className={styles.buttonsMobile}>
                <Link className={styles.button} href={CONTACTS}>
                    <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}><Htag tag={'link'}>Связаться
                        с нами</Htag></ButtonComponent>
                </Link>
                <div className={styles.link}>
                    <Link href={PRICE}><Htag tag={'link'}>Узнать цены</Htag></Link>
                </div>
            </div>
            <div className={styles.extraInfoMobile}>
                <div className={styles.eiIcon}>{icon}</div>
                <div className={styles.eiDesc}>
                    <div className={styles.eiTitle}><Htag tag={'h7'}>Злоупотребление парсингом</Htag></div>
                    <div className={styles.eiText}>Неправомерное использование парсинга, например, для организации
                        DDOS-атак, является незаконным. Важно принимать меры защиты от таких атак.
                    </div>
                </div>
            </div>
        </section>
    );
};
