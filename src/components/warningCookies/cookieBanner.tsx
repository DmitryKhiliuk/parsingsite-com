'use client'
import React, {ReactNode, useEffect, useRef, useState} from 'react';
import {Button} from "primereact/button";
import {getCookie, setCookie} from "cookies-next";
import {Toast} from "primereact/toast";
import styles from './cookieBanner.module.sass';
import {WarningCookies} from "@/components/warningCookies/warningCookies";

const CookieBanner = () => {
    const toast = useRef<Toast>(null);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        const saved = getCookie('cookieConsent');
        if (saved === undefined) {
            setShowBanner(true);
        }
    }, []);

    useEffect(() => {
        if (showBanner) {
            showCookieToast();
        }
    }, [showBanner]);

    const showCookieToast = () => {
        // Очищаем предыдущие тосты перед показом нового
        toast.current?.clear();
        const link = <WarningCookies text={'Политике конфиденциальности'}/>
        toast.current?.show({
            severity: 'success', // зеленый цвет
            summary: 'Мы используем cookies',
            sticky: true,
            content:  (
                <div className="flex flex-column" style={{flex: '1'}}>
                    <div className="text-center">
                        <p>
                            Мы используем cookies для улучшения работы сайта, аналитики и персонализации.
                            Продолжая использовать сайт, вы соглашаетесь с использованием файлов cookies. Подробнее в {link}.
                        </p>
                    </div>
                    <div style={{display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: 10}}>
                       {/* <Button
                            label="Отклонить"
                            onClick={decline}
                            className="p-button-text p-button-sm"
                        />*/}
                        <Button
                            label="Принять"
                            onClick={accept}
                            className="p-button-sm"
                            autoFocus

                        />
                    </div>
                </div>
            ),
            className: styles['custom-green-toast'] // кастомный класс для прозрачности
        });
    };

    const accept = () => {
        setCookie('cookieConsent', 'true', {path: '/'});
        setShowBanner(false);
        //location.reload()
        toast.current?.clear();
    };

    const decline = () => {
        setCookie('cookieConsent', 'false', {path: '/'});
        setShowBanner(false);
        toast.current?.clear();
    };

    return <Toast ref={toast} position="bottom-left" />;
};

export default CookieBanner