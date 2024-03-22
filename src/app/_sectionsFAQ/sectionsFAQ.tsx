'use client'
import React, {useState} from 'react';
import styles from './sectionsFaq.module.sass'
import {Accordion, AccordionTab, AccordionTabChangeEvent} from "primereact/accordion";
import Image from "next/image";
import cn from "classnames";
import {questions} from "@/data/dataFAQSection";
import {ItemFaq} from "@/app/_sectionsFAQ/itemFAQ";
import {Htag} from "@/components/Htag";


export const SectionsFaq = () => {

    const [active, setActive] = useState<number|number[]|null>(null)

    const onTabClose = (e: AccordionTabChangeEvent) => {
        setActive(null)

    }

    const onTabOpen = (e: AccordionTabChangeEvent) => {
        setActive(e.index)
    }

    const onChange = (e: AccordionTabChangeEvent) => {}

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h2'}>Часто задаваемые вопросы</Htag></div>
                <p className={styles.subText}>Парсинг сайтов всегда вызывает сомнения, относительно его законности в России (и в других странах). Мы довольно долго занимаемся этим бизнесом и подготовили ответы на ваши наиболее, (как нам кажется) часто задаваемые вопросы:</p>
                <div className={styles.content}>
                    <Accordion activeIndex={active} collapseIcon=" "  expandIcon=" " onTabClose={onTabClose} onTabOpen={onTabOpen} onTabChange={onChange} className={styles.accordion}>
                        {questions.map((el, index) => {
                            if (index<=2)
                            return <AccordionTab key={el.id} header={<div className={styles.header}>
                                <div className={styles.titleBox}><span className={styles.number}><Htag tag={'h7'}>{el.id}</Htag></span>{el.title}</div>
                                <ItemFaq active={active === index}/>
                            </div>}>
                                <div className={styles.cont}>
                                    <p>{el.text}</p>
                                </div>
                            </AccordionTab>
                        })}
                    </Accordion>
                    <Accordion activeIndex={active} collapseIcon=" " expandIcon=" " onTabClose={onTabClose} onTabOpen={onTabOpen} onTabChange={onChange} className={styles.accordion}>
                        {questions.map((el, index) => {
                            if (index>2)
                                return (
                                    <AccordionTab  key={el.id} header={<div className={styles.header}><div className={styles.titleBox}><span className={styles.number}><Htag tag={'h7'}>{el.id}</Htag></span>{el.title}</div><ItemFaq active={active === index}/></div>}>
                                        <div className={styles.cont}>
                                            <p>{el.text}</p>
                                        </div>
                                    </AccordionTab>)
                        } )}
                    </Accordion>
                </div>
            </div>
        </section>
    );
};

