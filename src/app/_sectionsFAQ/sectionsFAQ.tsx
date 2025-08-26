'use client'
import React, {useState} from 'react';
import styles from './sectionsFaq.module.sass'
import {Accordion, AccordionTab, AccordionTabChangeEvent} from "primereact/accordion";
import {ItemFaq} from "@/app/_sectionsFAQ/itemFAQ";
import {Htag} from "@/components/Htag";


// Компонент SectionsFaq отвечает за вывод секции часто задаваемых вопросов (FAQ)
const SectionsFaq = ({data, place}:any) => {
    // active — индекс открытого таба аккордеона
    const [active, setActive] = useState<number|number[]|null>(null)

    // Обработчик закрытия таба аккордеона
    const onTabClose = (e: AccordionTabChangeEvent) => {
        setActive(null)
    }

    // Обработчик открытия таба аккордеона
    const onTabOpen = (e: AccordionTabChangeEvent) => {
        setActive(e.index)
    }

    // Обработчик изменения таба аккордеона (не используется)
    const onChange = (e: AccordionTabChangeEvent) => {}

    return (
        // Основной контейнер секции FAQ
        <section className={styles.main} id={'FAQ'} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                {/* Описание секции */}
                <p className={styles.subText}>{data.description}</p>
                <div className={styles.content}>
                    {/* Первый аккордеон: первые 3 вопроса */}
                    <Accordion activeIndex={active} collapseIcon=" "  expandIcon=" " onTabClose={onTabClose} onTabOpen={onTabOpen} onTabChange={onChange} className={styles.accordion} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
                        {Object.values(data.items).map((el:any, index) => {
                            if (index<=2)
                            return <AccordionTab key={el.id} header={<div className={styles.header} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
                                <div className={styles.titleBox}><span className={styles.number}>{el.id}</span>{el.title}</div>
                                <ItemFaq active={active === index}/>
                            </div>}>
                                <div className={styles.cont} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
                                    <p>{el.text}</p>
                                </div>
                            </AccordionTab>
                        })}
                    </Accordion>
                    {/* Второй аккордеон: остальные вопросы */}
                    <Accordion activeIndex={active} collapseIcon=" " expandIcon=" " onTabClose={onTabClose} onTabOpen={onTabOpen} onTabChange={onChange} className={styles.accordion} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
                        {Object.values(data.items).map((el:any, index) => {
                            if (index>2)
                                return (
                                    <AccordionTab  key={el.id} header={<div className={styles.header} style={{background: place ? 'white' : 'var(--bg_grey)'}}><div className={styles.titleBox}><span className={styles.number}>{el.id}</span>{el.title}</div><ItemFaq active={active === index}/></div>}>
                                        <div className={styles.cont} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
                                            <p>{el.text}</p>
                                        </div>
                                    </AccordionTab>)
                        })}
                    </Accordion>
                </div>
            </div>
        </section>
    )
};

export default SectionsFaq;