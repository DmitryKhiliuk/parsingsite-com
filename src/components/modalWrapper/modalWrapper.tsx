'use client'
import React, {useState} from 'react';
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {ModalForm} from "@/components/forms/modalForm";
import {Modal} from "@/components/modal";
import Image from "next/image";
import {CatalogForm} from "@/components/catalogForm";
import styles from './modalWrapper.module.sass';

interface ModalWrapperPropsType {
    title: string;
    apperance: "primary" | "secondary" | "ghost"
    page?: string
    contentType?: 'modalForm' | 'catalogForm'
    typeLink?: 'link' | 'button'
}

export const ModalWrapper = ({title, apperance, page, contentType, typeLink}:ModalWrapperPropsType) => {

    const [modal, setModal] = useState(false)

    const close = <Image
        src="/icons/close.svg"
        width={24}
        height={24}
        alt="close"
    />
    const onModalHandler = (value: boolean) => {
        setModal(value)
    }

    return (
        <div>
            <Modal callBack={onModalHandler}
                   visible={modal}
                   style={{width: '577px'}}
                   closeIcon={close}
                   header={'Введите свой номер и в течение 15 минут наш менеджер вам перезвонит'}>
                {contentType === 'catalogForm' ? <CatalogForm title={'Заказать'} component={'service'} idTag={page?page:''}/> : <ModalForm callBack={onModalHandler} page={page}/>}
            </Modal>
            {typeLink === 'link' ?
                <div className={styles.linkMob} onClick={() => onModalHandler(!modal)}>
                    <Htag tag={'link'}>{title}</Htag>
                </div> :
            <ButtonComponent
                type={'button'}
                callBack={onModalHandler}
                flag={modal}
                size={'large'}
                apperance={ apperance}><Htag tag={'link'}>{title}</Htag></ButtonComponent>}
        </div>
    )}