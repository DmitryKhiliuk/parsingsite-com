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
import {LogoComp} from "@/components/logoComp";
import {ModalForForm} from "@/components/modalForForm";
import {signIn} from "next-auth/react";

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

    // Авторизация через Keycloak
    const onLoginClick = () => {
        try {
            const target = `${window.location.origin}/private/main`
            // Перенаправляем на стандартный роут NextAuth с провайдером keycloak и нужным callbackUrl
            void signIn('keycloak', { callbackUrl: target })
        } catch (e) {
            // Запасной вариант: прямой переход со всеми параметрами
            const fallback = `/api/auth/signin/keycloak?callbackUrl=${encodeURIComponent(window.location.origin + '/private/main')}`
            window.location.href = fallback
        }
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
                        <div onClick={onClickHandler} className={cn(styles.icon, searchComp && styles.active)}>{search}</div>
                        {/* Кнопка авторизации Keycloak */}
                        <ButtonComponent
                            apperance={'secondary'}
                            size={'small'}
                            type={'button'}
                            callBack={() => onLoginClick()}
                        >
                            <Htag tag={'link'}>Войти</Htag>
                        </ButtonComponent>
                        <ModalForForm
                            type={'modal-form'}
                            header={'Введите свой номер и в течение 15 минут наш менеджер вам перезвонит'}
                            tag={'главная (шапка)'}
                            buttonProps={
                                {
                                    apperance: 'primary',
                                    size: 'small',
                                    type: 'button',
                                    children: <Htag tag={'link'}>Заказать звонок</Htag>
                                }
                        }/>
                    </div>
                    <div className={styles.mobileMenu}><MobileMenu/></div>
                </div>
            </div>
        </div>
    );
};
