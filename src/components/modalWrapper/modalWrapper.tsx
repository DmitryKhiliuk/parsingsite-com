'use client'
import React, {useState} from 'react';
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {ModalForm} from "@/components/forms/modalForm";
import {Modal} from "@/components/modal";
import Image from "next/image";

interface ModalWrapperPropsType {
    title: string;
    apperance: "primary" | "secondary" | "ghost"
    page?: string
}

export const ModalWrapper = ({title, apperance, page}:ModalWrapperPropsType) => {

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
                <ModalForm callBack={onModalHandler} page={page}/>
            </Modal>
            <ButtonComponent
                type={'button'}
                callBack={onModalHandler}
                flag={modal}
                size={'large'}
                apperance={ apperance}><Htag tag={'link'}>{title}</Htag></ButtonComponent>
        </div>
    );
};
