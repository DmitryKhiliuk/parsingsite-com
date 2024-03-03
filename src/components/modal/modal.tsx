'use client'
import React, {ReactNode} from 'react';
import {Dialog} from "primereact/dialog";
import {ModalForm} from "@/components/forms/modalForm";
import {Htag} from "@/components/Htag";
import Image from "next/image";

interface ModalPropsType {
    callBack: (value: boolean) => void
    visible: boolean
    children: ReactNode
}

export const Modal = ({callBack, visible, children}: ModalPropsType) => {

    const close = <Image
        src="/icons/close.svg"
        width={24}
        height={24}
        alt="close"
    />

    const onHideHandler = () => {
        callBack(false)
    }

    return (
        <>
            <Dialog header={<Htag tag={'h7'}>Введите свой номер и в течение 15 минут<br/> наш менеджер вам перезвонит</Htag>}
                    visible={visible}
                    style={{ width: '577px'}}
                    onHide={onHideHandler}
                    closeIcon={close}
                    dismissableMask={true} >
                {children}
            </Dialog>
        </>
    );
};

