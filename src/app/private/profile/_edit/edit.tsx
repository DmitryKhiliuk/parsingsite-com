'use client'
import React, {useState} from 'react';
import {deleteCookie} from "cookies-next";

import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {PRIVATE} from "@/const/routes";
import {useRouter} from "next/navigation";
import {ModalForm} from "@/components/forms/modalForm";
import {Modal} from "@/components/modal";
import Image from "next/image";
import {EditForm} from "@/app/private/profile/_edit/editForm";
import {ModalBooking} from "@/app/_header/modalBooking";

interface EditPropsType {
    data: any;
    wooData: any;
    type: 'topFormProfile' | 'secondFormProfile'
}

export const Edit = ({data, wooData, type}:EditPropsType) => {

    const [modal, setModal] = useState(false)

    const onModalHandler = (value: boolean) => {
        setModal(value)
    }

    const close = <Image
        src="/icons/close.svg"
        width={24}
        height={24}
        alt="close"
    />

    return (
        <>
            <ButtonComponent
                type={'button'}
                callBack={onModalHandler}
                size={'small'}
                apperance={'primary'}><Htag tag={'link'}>Изменить</Htag>
            </ButtonComponent>
            <Modal callBack={onModalHandler}
                   visible={modal}
                   style={{width: '577px'}}
                   closeIcon={close}
                   header={type === 'topFormProfile' ? 'Изменение личных данных' : 'Изменение данных пользователя'}>
                <EditForm data={data} wooData={wooData} callBack={onModalHandler} type={type} />
            </Modal>
            <ModalBooking visible={modal} callBack={onModalHandler} type={'edit'} dataType={type} data={data} wooData={wooData} place={'modal-form'} tag={'privat'}/>
        </>

    );
};
