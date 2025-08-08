'use client'
import React, {useState} from 'react';
import styles from './sectionsFaq.module.sass'
import {Accordion, AccordionTab, AccordionTabChangeEvent} from "primereact/accordion";
import {ItemFaq} from "@/app/_sectionsFAQ/itemFAQ";
import {Htag} from "@/components/Htag";


const SectionsFaq = ({data, place}:any) => {

    const [active, setActive] = useState<number|number[]|null>(null)

    const onTabClose = (e: AccordionTabChangeEvent) => {
        setActive(null)

    }

    const onTabOpen = (e: AccordionTabChangeEvent) => {
        setActive(e.index)
    }

    const onChange = (e: AccordionTabChangeEvent) => {}

    return (
        <section className={styles.main} id={'FAQ'} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                <p className={styles.subText}>{data.description}</p>
                <div className={styles.content}>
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
                    <Accordion activeIndex={active} collapseIcon=" " expandIcon=" " onTabClose={onTabClose} onTabOpen={onTabOpen} onTabChange={onChange} className={styles.accordion} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
                        {Object.values(data.items).map((el:any, index) => {
                            if (index>2)
                                return (
                                    <AccordionTab  key={el.id} header={<div className={styles.header} style={{background: place ? 'white' : 'var(--bg_grey)'}}><div className={styles.titleBox}><span className={styles.number}>{el.id}</span>{el.title}</div><ItemFaq active={active === index}/></div>}>
                                        <div className={styles.cont} style={{background: place ? 'white' : 'var(--bg_grey)'}}>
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

export default SectionsFaq;