'use client'
import React, {useState} from 'react';
import {Htag} from "@/components/Htag";
import Image from "next/image";
import styles from './formMenu.module.sass'
import {Sidebar} from "primereact/sidebar";
import {SidePanel} from "@/app/catalogSearch/sidePanel";
import {ButtonComponent} from "@/components/button";
import {CatalogForm} from "@/components/catalogForm";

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

interface FormMenuPropsType {
    productName: string
}

export const FormMenu = ({productName}: FormMenuPropsType) => {

    const [visible, setVisible] = useState(false)

    const onClickHandler = () => {
        setVisible(!visible)
    }

    return (
        <>
            <div>
                <Sidebar visible={visible}
                         closeIcon={close}
                         header={<Htag tag={'h5'}>Отправить заявку</Htag>}
                         onHide={() => setVisible(false)}
                         baseZIndex={0}
                         blockScroll={true}
                         style={{width: 1024, paddingLeft: 15, borderWidth: 1, borderColor: 'rgba(36,36,36,.2)'}}>
                    <div className={styles.content}>
                        <CatalogForm title={'Отправить заявку'} component={'catalog'} idTag={productName}/>
                    </div>
                </Sidebar>
            </div>
            <div onClick={onClickHandler}>
                <ButtonComponent  apperance={'secondary'} type={'button'} size={'large'}><Htag tag={'link'}>Отправить заявку</Htag></ButtonComponent>
            </div>

        </>

    );
};
