'use client'
import React, {useState} from 'react';
import {Htag} from "@/components/Htag";
import Image from "next/image";
import styles from './catalogMenu.module.sass'
import {Sidebar} from "primereact/sidebar";
import {SidePanelBlogClient} from "@/app/blog/_sidePanel/sidePanelBlogClient";
import {SidePanelClient} from "@/components/sidePanel/sidePanelClient";
import {SidePanelCasesClient} from "@/app/cases/_sidePanel/sidePanelCasesClient";


interface CatalogMenuPropsType {
    type: 'catalog' | 'blog' | 'cases'
}

const icon = <Image
    src="/icons/sort.svg"
    width={24}
    height={24}
    alt="sortIcon"
/>

const close = <Image
    src="/icons/close.svg"
    width={24}
    height={24}
    alt="close"
/>

// Основной компонент меню каталога/блога/кейсов
export const CatalogMenu = ({type}:CatalogMenuPropsType) => {

    // Состояние видимости сайдбара
    const [visible, setVisible] = useState(false)

    // Обработчик клика по кнопке открытия/закрытия сайдбара
    const onClickHandler = () => {
        setVisible(!visible)
    }

    // Функция для получения нужного контента в зависимости от типа
    const getContent = () => {
        if (type === 'catalog') {return <SidePanelClient/>}
        if (type === 'blog') {return <SidePanelBlogClient/>}
        if (type === 'cases') {return <SidePanelCasesClient/>}
    }
    // Контент для отображения в сайдбаре
    const content = getContent()

    return (
        <>
            <div>
                {/* Сайдбар с фильтрами и сортировкой */}
                <Sidebar visible={visible}
                         closeIcon={close}
                         header={<Htag tag={'h5'}>Сортировка и фильтры</Htag>}
                         onHide={() => setVisible(false)}
                         baseZIndex={0}
                         blockScroll={true}
                         style={{width: 1024, paddingLeft: 15, borderWidth: 1, borderColor: 'rgba(36,36,36,.2)'}}>
                    <div className={styles.content}>
                        {content}
                    </div>
                </Sidebar>
            </div>
            <div>
                <div onClick={onClickHandler} className={styles.sortButton}>{icon} <Htag tag={'link'}>Сортировка и
                    фильтры</Htag></div>
            </div>

        </>

    );
};
