import React from 'react';
import {InputText} from "primereact/inputtext";
import 'primeicons/primeicons.css';
import styles from './input.Search.module.sass'
import Image from "next/image";

interface InputSearchPropsType {
    onClose: () => void
}

export const InputSearch = ({onClose}: InputSearchPropsType) => {

    const close = <Image
        src="/icons/close.svg"
        width={24}
        height={24}
        alt="close"
    />

    const search = <Image
        src="/icons/searchInput.svg"
        width={24}
        height={24}
        alt="searchInput"
    />

    const onCloseHandler = () => {
        onClose()
    }

    return (
        <div className={styles.main}>
            {/*<span className="p-input-icon-left p-input-icon-right" style={{display: "flex", alignItems: 'center'}}>
                <i className="pi pi-search" style={{fontSize: '1.5rem',}}/>
                <InputText placeholder="Введите ваш запрос и нажмите Enter" className={styles.input}/>
                <i onClick={onClose} className="pi pi-times" style={{fontSize: '1.5rem'}}/>
            </span>*/}
            <div>
                {search}
            </div>
            <InputText placeholder="Введите ваш запрос и нажмите Enter" className={styles.input}/>
            <div onClick={onClose} style={{cursor: "pointer"}}>
                {close}
            </div>
        </div>
    );
};

