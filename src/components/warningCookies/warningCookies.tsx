'use client'
import {Modal} from "@/components/modal";
import {Document} from "@/components/warningCookies/document";
import { Button } from "primereact/button";
import {useState} from "react";

export const WarningCookies = ({text}: {text: string}) => {
    const [modal, setModal] = useState(false);
    return (
        <>
            <a style={{color: '#22c55e', textDecoration: 'underline', cursor: 'pointer'}} onClick={() => setModal(true)}>
                {text}
            </a>
            <Modal callBack={(value) => setModal(value)} visible={modal} header={"Политика конфиденциальности сайта parsingite.ru"} >
                <Document/>
            </Modal>
        </>
    );
};
