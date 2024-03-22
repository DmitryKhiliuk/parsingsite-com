'use client'
import React, {useState} from 'react';
import styles from './sectionsFaq.module.sass'
import {Accordion, AccordionTab, AccordionTabChangeEvent} from "primereact/accordion";
import Image from "next/image";
import cn from "classnames";
import {questions} from "@/data/dataFAQSection";
import {ItemFaq} from "@/app/_sectionsFAQ/itemFAQ";



export const SectionsFaq = () => {

    const [active, setActive] = useState<number|number[]>(-1)

    const onTabClose = (e: AccordionTabChangeEvent) => {
        setActive(e.index)
    }

    const onTabOpen = (e: AccordionTabChangeEvent) => {
        setActive(-1)
    }

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <Accordion collapseIcon=" "  expandIcon=" " onTabClose={onTabClose} onTabOpen={onTabOpen}>
                    {questions.map((el, index) => {
                        return <AccordionTab key={el.id} header={<div className={styles.header} >
                            <div><span>{el.id}</span>{el.title}</div>
                            <div>
                                <Image
                                    src="/icons/collapseStr.svg"
                                    width={40}
                                    height={40}
                                    className={cn(styles.icon, {
                                        [styles.iconCollapse]: active !== -1 && active !== index,
                                        [styles.active]: active === index,
                                    })}
                                    alt="collapse"
                                />
                            </div>
                        </div>} >
                            <p>{el.text}</p>
                        </AccordionTab>
                    } )}
                </Accordion>
            </div>
        </section>
    );
};

