'use client'
import * as React from 'react';
import {useState} from 'react';
import styles from './headerMain.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {Menu} from "@/app/_header/menu";
import {InputSearch} from "@/app/_header/inputSearch/inputSearch";
import cn from "classnames";
import {MobileMenu} from "@/app/_header/menu/mobileMenu";
import Link from "next/link";
import {MAIN} from "@/const/routes";
import {Modal} from "@/components/modal";
import {ModalForm} from "@/components/forms/modalForm";
import {ModalBooking} from "@/app/_header/modalBooking";
import {LogoComp} from "@/components/logoComp";

export const HeaderMain = () => {
    // Состояние для отображения компонента поиска
    const [searchComp, setSearchComp] = useState(false)
    // Состояние для отображения модального окна
    const [modal, setModal] = useState(false)

    // Иконка поиска
    const search = <Image
        src="/icons/sarchIcon.svg"
        width={24}
        height={24}
        alt="searchIcon"
    />

    // Иконка закрытия
    const close = <Image
        src="/icons/close.svg"
        width={24}
        height={24}
        alt="close"
    />

    // Открыть компонент поиска
    const onClickHandler = () => {
        setSearchComp(true)
    }

    // Закрыть компонент поиска
    const onClose = () => {
        setSearchComp(false)
    }

    // Открыть/закрыть модальное окно
    const onModalHandler = (value: boolean) => {
        setModal(value)
    }

    return (
        // Основной контейнер хедера
        <div className={styles.headerMain}>
            <div className={styles.headerSubMain}>
                <div className={styles.container}>
                    {/* Логотип с переходом на главную */}
                    <Link href={MAIN}><LogoComp/></Link>
                    <div className={styles.navigate}>
                        {/* Если открыт поиск — показываем InputSearch, иначе меню */}
                        {searchComp ?
                            <div className={styles.input}><InputSearch onClose={onClose}/></div> :
                            <div className={styles.menu}><Menu/></div>
                        }
                    </div>
                    <div className={styles.buttons}>
                        {/* Кнопка открытия поиска */}
                        <div onClick={onClickHandler}
                             className={cn(styles.icon, searchComp && styles.active)}>{search}</div>
                        <ButtonComponent
                            type={'button'}
                            callBack={onModalHandler}
                            flag={modal}
                            size={'small'}
                            apperance={'primary'}><Htag tag={'link'}>Заказать звонок</Htag></ButtonComponent>
                    </div>
                    <div className={styles.mobileMenu}><MobileMenu/></div>
                </div>
            </div>
            {modal && <Modal callBack={onModalHandler}
                   visible={modal}
                   style={{width: '577px'}}
                   closeIcon={close}
                   header={'Введите свой номер и в течение 15 минут наш менеджер вам перезвонит'}>
                <ModalForm callBack={onModalHandler} page={'главная (шапка)'}/>
            </Modal>}
            {modal && <ModalBooking visible={modal} callBack={onModalHandler}/>}
        </div>
    );
};
