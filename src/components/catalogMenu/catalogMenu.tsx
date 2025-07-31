'use client'
import React, {Suspense, useState} from 'react';
import {Htag} from "@/components/Htag";
import Image from "next/image";
import styles from './catalogMenu.module.sass'
import {Sidebar} from "primereact/sidebar";
import {SidePanelBlog} from "@/app/blog/_sidePanel";
import {Loader} from "@/components/loader/loader";
import {SidePanel} from "@/components/sidePanel";
import {SidePanelCases} from "@/app/cases/_sidePanel/sidePanelCases";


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

export const CatalogMenu = ({type}:CatalogMenuPropsType) => {

    const [visible, setVisible] = useState(false)

    const onClickHandler = () => {
        setVisible(!visible)
    }

    const getContent = () => {
        if (type === 'catalog') {return <SidePanel/>}
        if (type === 'blog') {return <SidePanelBlog/>}
        if (type === 'cases') {return <SidePanelCases/>}
    }
    const content = getContent()

    return (
        <>
            <div>
                <Sidebar visible={visible}
                         closeIcon={close}
                         header={<Htag tag={'h5'}>Сортировка и фильтры</Htag>}
                         onHide={() => setVisible(false)}
                         baseZIndex={0}
                         blockScroll={true}
                         style={{width: 1024, paddingLeft: 15, borderWidth: 1, borderColor: 'rgba(36,36,36,.2)'}}>
                    <div className={styles.content}>
                        <Suspense fallback={
                            <div style={{
                                marginLeft: "100px",
                                marginTop: "200px",
                            }}>
                                <Loader/>
                            </div>
                        }>
                            {content}
                        </Suspense>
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
