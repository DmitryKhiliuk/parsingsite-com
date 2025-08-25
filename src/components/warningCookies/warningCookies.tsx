'use client'
import {Modal} from "@/components/modal";
import {Document} from "@/components/warningCookies/document";
import { Button } from "primereact/button";
import {useState} from "react";
import {Contract} from "@/components/warningCookies/contract";

export const WarningCookies = ({text, type}: {text: string, type?: string}) => {
    const [modal, setModal] = useState(false);
    return (
        <>
            <span style={{color: '#22c55e', textDecoration: 'underline', cursor: 'pointer'}} onClick={() => setModal(true)}>
                {text}
            </span>
            <Modal callBack={(value) => setModal(value)} visible={modal} header={type === 'contract' ? 'Договор-оферта' :  "Политика конфиденциальности сайта parsingite.ru"} >
                {type === 'contract' ? <Contract/> : <Document/>}
            </Modal>
        </>
    );
};
