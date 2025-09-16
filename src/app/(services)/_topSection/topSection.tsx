import React, {ReactElement} from 'react';
import styles from './topSection.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {MAIN, PRICE} from "@/const/routes";
import {ModalWrapper} from "@/components/modalWrapper";
import type {Metadata} from "next";
import {FormMenu} from "@/components/formMenu/formMenu";
import Link from "next/link";
import Image from "next/image";
import {CrumbsType} from "@/types/types";
import {ModalForForm} from "@/components/modalForForm";


interface TopSectionPropsType {
    data: {
        page: string
        title: string
        text: string
    }
    image: ReactElement
}

export const metadata: Metadata = {
    title: "parsingsite.ru",
    description: "Ищете парсер сайтов для сбора данных или товаров с сайтов конкурентов? Закажите парсинг сайтов в таблицу Ексель, CSV JSON у нас со скидкой!",
};

export const TopSection = ({data, image}: TopSectionPropsType) => {

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: data.title, url: ''},
    ]

    const arrow = <Image
        src="/sliderIcons/vector.svg"
        width={35}
        height={35}
        alt="arrow"
    />
    return (
        <section className={styles.topSection}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.topContent}>

                    <div className={styles.titleBox}>
                        <div className={styles.topDecor}></div>
                        <div className={styles.topDecorSm}></div>
                        <div className={styles.line}></div>
                        <div className={styles.leftContent}>
                            {/* Блок с заголовком и описанием услуги */}
                            <div className={styles.topText}>
                                <div className={styles.topTitle}>
                                    <Htag tag={'h1'}>{data.title}</Htag>
                                </div>
                                <div className={styles.topDesc}>
                                    {data.text}
                                </div>
                            </div>
                            <div className={styles.buttons}>
                                {/* Кнопки: модальное окно заявки, форма заказа, переход к ценам */}
                                <div className={styles.topButton}>
                                    <div className={styles.modalButton}>
                                        <ModalForForm
                                            type={'catalog-form'}
                                            header={'Оставьте заявку, и мы свяжемся с вами в ближайшее время'}
                                            tag={data.title}
                                            buttonProps={
                                                {
                                                    apperance: 'secondary',
                                                    size: 'large',
                                                    type: 'button',
                                                    children: <Htag tag={'link'}>Заказать услугу</Htag>
                                                }
                                            }/>
                                    </div>
                                    <div className={styles.buttonForm}>
                                        <FormMenu productName={data.title}/>
                                    </div>
                                </div>
                                <Link href={PRICE}>
                                    <div className={styles.price}>
                                        <Htag tag={'h7'}>УЗНАТЬ ЦЕНЫ</Htag>
                                        {arrow}
                                    </div>
                                </Link>
                            </div>
                        </div>
                        {/* Блок с изображением услуги */}
                        <div className={styles.image}>
                            {image}
                        </div>
                        <div className={styles.bottomDecor}></div>
                    </div>
                </div>
            </div>

        </section>
    );
};
