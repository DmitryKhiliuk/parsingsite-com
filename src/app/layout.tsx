import * as React from "react";
import type {Metadata} from "next";
import {Manrope} from "next/font/google";
import "./globals.css";
import {PrimeReactProvider} from "primereact/api";
import "../styles/primereact-theme/themes/mytheme/theme.scss";
import styles from './page.module.sass'
import {Messenger} from "@/components/messenger";
import {Dial} from "@/components/dial";
import NextTopLoader from "nextjs-toploader";
import {Metrika} from "@/utils/metrika";
import {Suspense} from "react";
import {CookieBanner} from "@/components/warningCookies";
import {Metrika1} from "@/utils/metrika1";


const manrope = Manrope({ subsets: ["latin"] });
const Header = React.lazy(() => import("@/app/_header/header"));
const Footer = React.lazy(() => import("@/app/_footer/footer"));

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
                    <CookieBanner />
                    <Suspense>
                        <Metrika1 />
                    </Suspense>
                    {/*<div className={styles.wrapper}>
                        <Background/>
                    </div>*/}
                    <div className={styles.messenger}>
                        <Messenger/>
                    </div>
                    <div className={styles.dial}>
                        <Dial/>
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
