'use client'
import React, {useEffect, useState} from 'react';
import {Dialog} from "primereact/dialog";
import {Button} from "primereact/button";
import {getCookie, setCookie} from "cookies-next";


export const CookieBanner = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const saved = getCookie('cookieConsent');
        if (!saved) {
            setVisible(true);
        }
    }, []);

    const accept = () => {
        setCookie('cookieConsent', 'true', { path: '/' });
        setVisible(false);

    };

    const decline = () => {
        setCookie('cookieConsent', 'false', { path: '/' });
        setVisible(false);

    };

    if (!visible) return null;

    const footerContent = (
        <div>
            <Button label="No" icon="pi pi-times" onClick={decline} className="p-button-text" />
            <Button label="Yes" icon="pi pi-check" onClick={accept} autoFocus />
        </div>
    );

    return (

        <Dialog header="Header" visible={visible} position={'bottom-left'} style={{width: '50vw'}} onHide={() => {
            if (!visible) return;
            setVisible(false);
        }} footer={footerContent} draggable={false} resizable={false}>
            <p >
                Мы используем cookies для улучшения работы сайта, аналитики и персонализации. Продолжая использовать сайт, вы соглашаетесь с использованием файлов cookies. Подробнее в [Политике конфиденциальности].
            </p>
        </Dialog>
    );
};