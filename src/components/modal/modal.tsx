'use client'
import React, {ReactNode} from 'react';
import {Dialog, DialogProps} from "primereact/dialog";
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {IconType} from "primereact/utils";

interface ModalPropsType {
    callBack: (value: boolean) => void
    visible: boolean
    header?: string
    style?: {}
    headerStyle?: {}
    contentStyle?: {}
    closeIcon?: IconType<DialogProps>
    children: ReactNode
}

export const Modal = ({callBack,
                          visible,
                          header,
                          style,
                          headerStyle,
                          contentStyle,
                          closeIcon,
                          children}: ModalPropsType) => {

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
            <Dialog header={header ? <div style={{width: '440px'}}><Htag tag={'h7'}>{header}</Htag></div> : undefined}
                    showHeader={!!header}
                    visible={visible&&window.innerWidth>1024}
                    style={style}
                    headerStyle={headerStyle}
                    contentStyle={contentStyle}
                    onHide={onHideHandler}
                    closeIcon={closeIcon}
                    dismissableMask={true} >
                {children}
            </Dialog>
        </>
    );
};

