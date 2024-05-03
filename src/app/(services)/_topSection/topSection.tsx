import React, {ReactElement} from 'react';
import styles from './topSection.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {MAIN} from "@/const/routes";
import {ModalWrapper} from "@/components/modalWrapper";
import type {Metadata} from "next";
import {FormMenu} from "@/app/catalogSearch/_formMenu/formMenu";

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

export const TopSection = ({data, image}:TopSectionPropsType) => {

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: data.page, url: ''},
    ]

    return (
        <section className={styles.topSection}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.topContent}>
                    <div className={styles.leftContent}>
                        <div className={styles.topText}>
                            <div className={styles.topTitle}>
                                <Htag tag={'h1'}>{data.title}</Htag>
                            </div>
                            <div className={styles.topDesc}>
                                {data.text}
                            </div>
                        </div>
                        <div className={styles.topButton}>
                            <div className={styles.modalButton}>
                                <ModalWrapper title={'Оставить заявку'} apperance={'secondary'}/>
                            </div>
                            <div className={styles.buttonForm}>
                                <FormMenu productName={data.title}/>
                            </div>
                        </div>
                    </div>
                    <div className={styles.image}>
                        {image}
                    </div>

                </div>
            </div>

        </section>
    );
};

