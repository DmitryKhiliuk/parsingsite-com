"use client";

import Link from "next/link";
import { ButtonComponent } from "@/components/button";
import { Htag } from "@/components/Htag";
import styles from "./payment-status.module.sass";

export function PaymentStatusHomeButton() {
    return (
        <div className={styles.footer}>
            <Link href="/">
                <ButtonComponent apperance="primary" type="button" size="middle">
                    <Htag tag={"link"}>На главную</Htag>
                </ButtonComponent>
            </Link>
        </div>
    );
}
