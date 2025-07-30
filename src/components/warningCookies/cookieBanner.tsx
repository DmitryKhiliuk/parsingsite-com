'use client'
import React, {useEffect, useRef, useState} from 'react';
import {Button} from "primereact/button";
import {getCookie, setCookie} from "cookies-next";
import {Toast} from "primereact/toast";

export const CookieBanner = () => {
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

        toast.current?.show({
            severity: 'info',
            summary: 'Мы используем cookies',
            sticky: true,
            content: () => (
                <div className="flex flex-column" style={{flex: '1'}}>
                    <div className="text-center">
                        <p>
                            Мы используем cookies для улучшения работы сайта, аналитики и персонализации.
                            Продолжая использовать сайт, вы соглашаетесь с использованием файлов cookies.
                            Подробнее в [Политике конфиденциальности].
                        </p>
                    </div>
                    <div className="flex justify-content-end gap-2 mt-3">
                        <Button
                            label="Отклонить"
                            onClick={decline}
                            className="p-button-text p-button-sm"
                        />
                        <Button
                            label="Принять"
                            onClick={accept}
                            className="p-button-sm"
                            autoFocus
                        />
                    </div>
                </div>
            )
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

    return <Toast ref={toast} position="bottom-center" />;
};