// Главный layout приложения. Здесь подключаются глобальные стили, шрифты, провайдеры и основные компоненты интерфейса.
import * as React from "react";
import {Suspense} from "react";
import type {Metadata} from "next";
import {Manrope} from "next/font/google";
import "./globals.css";
import {PrimeReactProvider} from "primereact/api";
//import "../styles/primereact-theme/themes/mytheme/theme.scss";
import styles from './page.module.sass'
import ThemeLoader from "@/utils/ThemeLoader";
import Providers from "../../providers";
import dynamic from 'next/dynamic';

// Подключение шрифта Manrope
const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['200', '400', '600', '800'],
  display: 'swap'
})

// Ленивое подключение основных компонентов
const Header = React.lazy(() => import("@/app/_header/header"));
const Footer = React.lazy(() => import("@/app/_footer/footer"));
const Messenger = React.lazy(() => import("@/components/messenger/messenger"));
const Dial = React.lazy(() => import("@/components/dial/dial"));
const Metrika1 = React.lazy(() => import("@/utils/metrika1"));
const NextTopLoader = React.lazy(() => import("nextjs-toploader"));
const CookieBanner = React.lazy(() => import("@/components/warningCookies/cookieBanner"));
import { GoogleTagManager } from '@next/third-parties/google';
import {UtmSourceCapture} from '@/components/UtmSourceCapture';
import type { Viewport } from 'next';

// Метаданные для SEO
export const metadata: Metadata = {
  title: "Парсер сайтов, товаров, данных в Excel CSV JSON",
  description: "Ищете парсер сайтов для сбора данных или товаров с сайтов конкурентов? Закажите парсинг сайтов в таблицу Ексель, CSV JSON у нас со скидкой!",
  icons: {
    icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-120x120.png", sizes: "120x120", type: "image/png" },
      ],
  },
};

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
};

// Загружаем провайдеры только на клиенте
const ClientProviders = dynamic(() => import("./ClientProviders"), {
  ssr: false, // Это критически важно для SSG
});

// Основная функция layout, оборачивает все страницы приложения
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

    return (
        <html lang="ru">
            <body className={manrope.className}>
            <Providers>
                 {/* Провайдер PrimeReact для UI-библиотеки */}
                <PrimeReactProvider >
                    <Suspense fallback={null}><UtmSourceCapture /></Suspense>
                    {/* Баннер cookies, лениво загружается */}
                    <Suspense fallback={<div>loading</div>}><CookieBanner /></Suspense>
                    {/* Загрузка темы */}
                    <ThemeLoader />
                    {/* Метрика Яндекс, лениво загружается */}
                    <Suspense><Metrika1 /></Suspense>
                    {/* Мессенджер, лениво загружается */}
                    <div className={styles.messenger}>
                        <Suspense fallback={<div>loading</div>}><Messenger/></Suspense>
                    </div>
                    {/* Кнопка быстрого набора, лениво загружается */}
                    <div className={styles.dial}>
                        <Suspense fallback={<div>loading</div>}><Dial/></Suspense>
                    </div>
                    {/* Шапка сайта, лениво загружается */}
                    <Suspense fallback={'<div>Загрузка...</div>'}>
                        <Header/>
                    </Suspense>
                    {/* Лоадер для переходов между страницами */}
                    <NextTopLoader
                        color='#279400'
                        initialPosition={0.08}
                        crawlSpeed={200}
                        height={3}
                        crawl={true}
                        showSpinner={true}
                        easing="ease"
                        speed={200}
                        shadow="0 0 10px #2299DD,0 0 5px #2299DD"
                        template='<div class="bar" role="bar"><div class="peg"></div></div>
                        <div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
                        zIndex={1600}
                        showAtBottom={false}
                    />
                    {/* Контент страницы */}
                    {children}
                    {/* Подвал сайта, лениво загружается */}
                    <Suspense fallback={'<div>loading</div>'}>
                        <Footer/>
                    </Suspense>
                </PrimeReactProvider>
            </Providers>
            </body>
            <GoogleTagManager gtmId="AW-18076506823" />
        </html>
    );
}
