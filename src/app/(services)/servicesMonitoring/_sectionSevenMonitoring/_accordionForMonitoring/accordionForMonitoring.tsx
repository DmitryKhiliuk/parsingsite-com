'use client'
import React, {useState} from 'react';
import styles from './accordionForMonitoring.module.sass'
import {Accordion, AccordionTab, AccordionTabChangeEvent} from "primereact/accordion";
import {monitoringAccordionData} from "@/data/monitoringSevice";
import cn from "classnames";
import Image from "next/image";
import {Htag} from "@/components/Htag";

export const AccordionForMonitoring = () => {

    const [active, setActive] = useState<any>([0])

    const onTabClose = (e: AccordionTabChangeEvent) => {
        setActive(active.filter((el) => el !== e.index))
    }

    const onTabOpen = (e: AccordionTabChangeEvent) => {
        setActive([...active, e.index])
    }

    return (
        <div>
            <Accordion multiple={true} activeIndex={[0]} onTabOpen={onTabOpen} onTabClose={onTabClose} collapseIcon=" " expandIcon=" ">
                {monitoringAccordionData.map((el, index) => {
                    return <AccordionTab key={el.id} header={<div className={cn(styles.header, {
                        [styles.headerActive]: active.includes(index),
                    })}>
                        <div className={styles.titleBox}>
                            <span className={styles.number}><Htag tag={'h6'}>{el.id}</Htag></span>
                            <Htag tag={'h6'}>{el.title}</Htag>
                        </div>
                        <Image
                            src="/services/monitoring/iconAcc.svg"
                            width={50}
                            height={50}
                            className={cn(styles.icon, {
                                [styles.iconCollapse]: active.includes(index),
                                [styles.active]: !active.includes(index),
                            })}
                            alt="collapse"
                        />
                    </div>}>
                        <ol className={styles.list}>
                            {el.list.map((item) => {
                                return <li key={item.subTitle} className={styles.item}>
                                    <div className={styles.subtitle}><Htag tag={'h7'}>{item.subTitle}</Htag></div>
                                    <div className={styles.text}>
                                        <div dangerouslySetInnerHTML={{__html: item.text}}/>
                                    </div>
                                </li>
                            })}
                        </ol>
                    </AccordionTab>
                })}
            </Accordion>
        </div>
    );
};

