import * as React from "react";
import {Suspense} from "react";
import type {Metadata} from "next";
import {Manrope} from "next/font/google";
import "./globals.css";
import {PrimeReactProvider} from "primereact/api";
//import "../styles/primereact-theme/themes/mytheme/theme.scss";
import styles from './page.module.sass'
import ThemeLoader from "@/utils/ThemeLoader";




const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['200', '400', '600', '800'],
  display: 'swap'
})
const Header = React.lazy(() => import("@/app/_header/header"));
const Footer = React.lazy(() => import("@/app/_footer/footer"));
const Messenger = React.lazy(() => import("@/components/messenger/messenger"));
const Dial = React.lazy(() => import("@/components/dial/dial"));
const Metrika1 = React.lazy(() => import("@/utils/metrika1"));
const NextTopLoader = React.lazy(() => import("nextjs-toploader"));
const CookieBanner = React.lazy(() => import("@/components/warningCookies/cookieBanner"));

export const metadata: Metadata = {
  title: "Парсер сайтов, товаров, данных в Excel CSV JSON",
  description: "Ищете парсер сайтов для сбора данных или товаров с сайтов конкурентов? Закажите парсинг сайтов в таблицу Ексель, CSV JSON у нас со скидкой!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


    return (
        <html lang="ru">
            <body className={manrope.className}>
                <PrimeReactProvider >
                    <Suspense fallback={<div>loading</div>}><CookieBanner /></Suspense>
                    <ThemeLoader />
                    <Suspense><Metrika1 /></Suspense>
                    {/*<div className={styles.wrapper}>
                        <Background/>
                    </div>*/}
                    <div className={styles.messenger}>
                        <Suspense fallback={<div>loading</div>}><Messenger/></Suspense>
                    </div>
                    <div className={styles.dial}>
                        <Suspense fallback={<div>loading</div>}><Dial/></Suspense>
                    </div>
                    <Suspense fallback={'<div>Загрузка...</div>'}>
                        <Header/>
                    </Suspense>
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
                    {children}
                    <Suspense fallback={'<div>loading</div>'}>
                        <Footer/>
                    </Suspense>
                </PrimeReactProvider>
            </body>
        </html>
    );
}
