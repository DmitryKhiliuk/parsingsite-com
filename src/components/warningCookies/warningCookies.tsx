'use client'
import {Modal} from "@/components/modal";
import {Document} from "@/components/warningCookies/document";
import { Button } from "primereact/button";
import {useState} from "react";

export const WarningCookies = () => {
    const [modal, setModal] = useState(false);
    return (
        <div>
            <Button onClick={() => setModal(true)}>Modal</Button>
            <Modal callBack={(value) => setModal(value)} visible={modal} header={"Политика конфиденциальности сайта parsingite.ru"} >
                <Document/>
            </Modal>
        </div>
    );
};

