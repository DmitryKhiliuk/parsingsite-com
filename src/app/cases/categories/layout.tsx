import type {Metadata} from "next";
import * as React from "react";
import styles from '../cases.module.sass'
import {SidePanelCasesWrapper} from "@/app/cases/_sidePanel/sidePanelCasesWrapper";

export const metadata: Metadata = {
    title: "Кейсы",
    description: "Наши успешные кейсы. ",
};



export default function CategoriesLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className={styles.main}>
            <div className={styles.container} id={'catalog'}>
                <div className={styles.content}>
                    <div className={styles.side}>
                        <SidePanelCasesWrapper />
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}