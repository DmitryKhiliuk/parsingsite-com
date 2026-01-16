// Компонент CookieBanner: баннер для согласия на использование cookies
'use client'
import React, {useEffect, useRef, useState} from 'react';
import {Button} from "primereact/button";
import {getCookie, setCookie} from "cookies-next";
import {Toast} from "primereact/toast";
import styles from './cookieBanner.module.sass';
import {WarningCookies} from "@/components/warningCookies/warningCookies";

const CookieBanner = () => {
    const toast = useRef<Toast>(null);
    const [showBanner, setShowBanner] = useState(false);
    const [isDesktop, setIsDesktop] = useState(false);

    // Определяем тип устройства (десктоп/мобильный)
    useEffect(() => {
        const checkScreenSize = () => {
            setIsDesktop(window.innerWidth > 1400);
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);

        return () => window.removeEventListener('resize', checkScreenSize);
    }, []);

    // Логика показа баннера: сразу для десктопа, с задержкой для мобильных
    useEffect(() => {
        const saved = getCookie('cookieConsent');
        if (saved === undefined) {
            if (isDesktop) {
                // Для разрешений больше 1400px показываем сразу
                setShowBanner(true);
            } else {
                // Для мобильных устройств показываем через 15 секунд
                const timer = setTimeout(() => {
                    setShowBanner(true);
                }, 15000);

                return () => clearTimeout(timer);
            }
        }
    }, [isDesktop]);

    // Показываем toast при появлении баннера
    useEffect(() => {
        if (showBanner) {
            showCookieToast();
        }
    }, [showBanner]); // eslint-disable-line react-hooks/exhaustive-deps

    // Функция показа toast
    const showCookieToast = () => {
        // Очищаем предыдущие тосты перед показом нового
        toast.current?.clear();
        const link = <WarningCookies text={'Политике конфиденциальности'}/>
        toast.current?.show({
            severity: 'success', // зеленый цвет
            summary: 'Мы используем cookies',
            sticky: isDesktop, // для десктопа делаем sticky
            life: isDesktop ? undefined : 5000, // для мобильных автоматически скрывается через 3 секунды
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

        // Автоматически скрываем banner через 3 секунды только для мобильных
        if (!isDesktop) {
            setTimeout(() => {
                setShowBanner(false);
                toast.current?.clear();
            }, 5000);
        }
    };

    const accept = () => {
        setCookie('cookieConsent', 'true', {path: '/', maxAge: 60 * 60 * 24 * 365}); // 1 год
        setShowBanner(false);
        //location.reload()
        toast.current?.clear();
    };

    const decline = () => {
        setCookie('cookieConsent', 'false', {path: '/', maxAge: 60 * 60 * 24 * 365}); // 1 год
        setShowBanner(false);
        toast.current?.clear();
    };

    return <Toast ref={toast} position="bottom-left" />;
};

export default CookieBanner