'use client'
import React, {useState} from 'react';
import {Modal} from "@/components/modal";
import {ModalForm} from "@/components/forms/modalForm";
import Image from "next/image";
import {CatalogForm} from "@/components/catalogForm";
import {ButtonComponent} from "@/components/button";
import {ButtonProps} from "@/components/button/Button";
import {ModalBooking} from "@/app/_header/modalBooking";

type ModalForFormProps = {
    type: 'modal-form' | 'catalog-form',
    buttonProps: ButtonProps,
    header: string
    tag: string

}

export const ModalForForm = ({type, buttonProps, header, tag}: ModalForFormProps) => {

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

    const content = {
        'modal-form': <ModalForm callBack={onModalHandler} page={tag}/>,
        'catalog-form': <CatalogForm callBack={onModalHandler} title={''} component={'contacts'} idTag={tag}/> // 'contacts' значит не каталог
    }
    return (
        <div>
            <ButtonComponent
                type={buttonProps.type}
                callBack={onModalHandler}
                flag={modal}
                size={buttonProps.size}
                apperance={buttonProps.apperance}>
                    {buttonProps.children}
            </ButtonComponent>
            {modal && <ModalBooking visible={modal} callBack={onModalHandler} tag={tag} place={type}/>}
            {modal && <Modal callBack={onModalHandler}
                             visible={modal}
                             style={{width: '577px'}}
                             closeIcon={close}
                             header={header}>
                {content[type]}
            </Modal>}
        </div>
    );
};

