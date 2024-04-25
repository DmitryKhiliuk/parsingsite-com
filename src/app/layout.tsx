import * as React from "react";
import type { Metadata } from "next";
import {Manrope} from "next/font/google";
import "./globals.css";
import {PrimeReactProvider} from "primereact/api";
import "../styles/primereact-theme/themes/mytheme/theme.scss";
import {Header} from "@/app/_header";
import {Footer} from "@/app/_footer";
import {Background} from "@/components/background";
const manrope = Manrope({ subsets: ["latin"] });
import styles from './page.module.sass'
import {Messenger} from "@/components/messenger";

export const metadata: Metadata = {
  title: "parsingsite.ru",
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
                <PrimeReactProvider>
                    <div className={styles.wrapper}>
                        <Background/>
                    </div>
                    <div className={styles.messenger}>
                        <Messenger/>
                    </div>
                    <Header/>
                        {children}
                    <Footer/>
                </PrimeReactProvider>
            </body>
        </html>
    );
}
