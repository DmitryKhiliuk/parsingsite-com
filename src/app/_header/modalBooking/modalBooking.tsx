import React, {useState} from 'react';
import {Sidebar} from "primereact/sidebar";
import {ModalForm} from "@/components/forms/modalForm";
import {Htag} from "@/components/Htag";
import Image from "next/image";
import styles from './modalBooking.module.sass'
import {SideProfileMenu} from "@/app/private/_sideProfileMenu";
import {EditForm} from "@/app/private/profile/_edit/editForm";
import {CatalogForm} from "@/components/catalogForm";


interface ModalBookingPropsType {
    callBack: (value: boolean) => void
    visible: boolean
    type?: string
    dataType?: 'topFormProfile' | 'secondFormProfile'
    data?: any
    tag: string
    wooData?: any
    place: 'modal-form' | 'catalog-form'
}
export const ModalBooking = ({callBack, visible, type, dataType, wooData, data, tag, place}: ModalBookingPropsType) => {

    const [modal, setModal] = useState(false)

    const close = <Image
        src="/icons/close.svg"
        width={24}
        height={24}
        alt="close"
    />

    const forms = {
        'modal-form': <ModalForm callBack={() => callBack(false)} page={tag}/>,
        'catalog-form': <CatalogForm callBack={() => callBack(false)} title={''} component={'contacts'} idTag={tag}/> // 'contacts' значит не каталог
    }
    console.log('place', place)
    const getContent = () => {
        if (type === 'menu') {
            return <Sidebar visible={visible && window.innerWidth <= 1024}
                            closeIcon={close}
                            header={<Htag tag={'h5'}>Меню</Htag>}
                            onHide={() => callBack(false)}
                            baseZIndex={0}
                            blockScroll={true}
                            style={{
                                width: 1024,
                                paddingLeft: 25,
                                paddingRight: 25,
                                borderWidth: 1,
                                borderColor: 'rgba(36,36,36,.2)'
                            }}>
                <div className={styles.content}>
                    <SideProfileMenu/>
                </div>
            </Sidebar>
        }
        if (type === 'edit') {
            return <Sidebar visible={visible&&window.innerWidth<=1024}
                            closeIcon={close}
                            header={<Htag tag={'h5'}>Изменить</Htag>}
                            onHide={() => callBack(false)}
                            baseZIndex={0}
                            blockScroll={true}
                            style={{width: 1024, paddingLeft: 25, paddingRight: 25, borderWidth: 1, borderColor: 'rgba(36,36,36,.2)'}}>
                <div className={styles.content}>
                    <EditForm data={data} wooData={wooData} callBack={callBack} type={dataType!}/>
                </div>
            </Sidebar>
        } else {
            return <Sidebar visible={visible&&window.innerWidth<=1024}
                            closeIcon={close}
                            header={<Htag tag={'h5'}>Заказать звонок</Htag>}
                            onHide={() => callBack(false)}
                            baseZIndex={0}
                            blockScroll={true}
                            style={{width: 1024, paddingLeft: 25, paddingRight: 25, borderWidth: 1, borderColor: 'rgba(36,36,36,.2)'}}>
                <div className={styles.content}>
                    <div className={styles.title}>
                        <Htag tag={'h7'}>Введите свой номер и в течение 15 минут наш менеджер вам перезвонит</Htag>
                    </div>
                    {forms[place]}
                </div>
            </Sidebar>
        }
    }

    const content = getContent()

    return (
        <div className="card flex justify-content-center">
            {content}
        </div>
    );
};

