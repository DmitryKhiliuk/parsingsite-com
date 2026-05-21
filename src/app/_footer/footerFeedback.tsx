'use client'
import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {Modal} from "@/components/modal";
import {FeedbackForm} from "@/components/forms/feedbackForm";
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {Sidebar} from "primereact/sidebar";
import {usePathname, useRouter, useSearchParams} from "next/navigation";
import footerStyles from './footer.module.sass'

export const FEEDBACK_QUERY = 'feedback'
const MODAL_HEADER = 'Оставьте оценку'

type FeedbackContextType = {
    openModal: (e?: React.MouseEvent) => void
}

const FeedbackContext = createContext<FeedbackContextType | null>(null)

export const FooterFeedbackProvider = ({children}: { children: React.ReactNode }) => {
    const [modal, setModal] = useState(false)
    const searchParams = useSearchParams()
    const pathname = usePathname()
    const router = useRouter()

    const closeIcon = (
        <Image src="/icons/close.svg" width={24} height={24} alt="close"/>
    )

    const closeModal = useCallback(() => {
        setModal(false)
        if (searchParams.get(FEEDBACK_QUERY)) {
            const params = new URLSearchParams(searchParams.toString())
            params.delete(FEEDBACK_QUERY)
            const query = params.toString()
            router.replace(query ? `${pathname}?${query}` : pathname)
        }
    }, [pathname, router, searchParams])

    const openModal = useCallback((e?: React.MouseEvent) => {
        e?.preventDefault()
        setModal(true)
    }, [])

    useEffect(() => {
        if (searchParams.get(FEEDBACK_QUERY)) {
            setModal(true)
        }
    }, [searchParams])

    return (
        <FeedbackContext.Provider value={{openModal}}>
            {children}
            <Modal
                callBack={closeModal}
                visible={modal}
                style={{width: '577px'}}
                closeIcon={closeIcon}
                header={MODAL_HEADER}
            >
                <FeedbackForm callBack={closeModal}/>
            </Modal>
            <Sidebar
                visible={modal && typeof window !== 'undefined' && window.innerWidth <= 1024}
                closeIcon={closeIcon}
                header={<Htag tag="h5">{MODAL_HEADER}</Htag>}
                onHide={closeModal}
                baseZIndex={0}
                blockScroll
                style={{
                    width: '100%',
                    maxWidth: 1024,
                    paddingLeft: 25,
                    paddingRight: 25,
                    borderWidth: 1,
                    borderColor: 'rgba(36,36,36,.2)'
                }}
            >
                <FeedbackForm callBack={closeModal}/>
            </Sidebar>
        </FeedbackContext.Provider>
    )
}

export const FooterRatingLink = () => {
    const ctx = useContext(FeedbackContext)
    if (!ctx) return null

    return (
        <a
            href={`?${FEEDBACK_QUERY}=1`}
            onClick={ctx.openModal}
            className={footerStyles.footerLink}
        >
            <Htag tag="link">Оставить оценку</Htag>
        </a>
    )
}
