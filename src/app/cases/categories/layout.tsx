import type {Metadata} from "next";
import * as React from "react";
import styles from '../_sidePanel/sidePanel.module.sass'
import {SidePanelCases} from "@/app/cases/_sidePanel/sidePanelCases";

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
                        <SidePanelCases />
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}