import type { Metadata } from "next";
import { Contract } from "@/components/warningCookies/contract";
import { OLD_URL } from "@/const/routes";
import styles from "./dogovor.module.sass";

export const metadata: Metadata = {
    title: "Договор-оферта | Parsingsite",
    description: "Публичная оферта на оказание услуг / выполнение работ.",
    alternates: {
        canonical: `${OLD_URL}/dogovor`,
    },
};

const DogovorPage = () => {
    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <Contract />
            </div>
        </div>
    );
};

export default DogovorPage;
