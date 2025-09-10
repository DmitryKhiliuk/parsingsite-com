'use client'
import React, {useState} from 'react';
import styles from './accordionForMonitoring.module.sass'
import {Accordion, AccordionTab, AccordionTabChangeEvent} from "primereact/accordion";
import {monitoringAccordionData} from "@/data/monitoringSevice";
import cn from "classnames";
import Image from "next/image";
import {Htag} from "@/components/Htag";

type AccordionForMonitoringProps = {
    data: {
        id: string
        title: string
        list: {
            subTitle: string
            text: string
        }[]
    }[],
    type?: string
}
    export const AccordionForMonitoring = ({data, type}: AccordionForMonitoringProps) =>
{

    const [active, setActive] = useState<any>([0])

    const onTabClose = (e: AccordionTabChangeEvent) => {
        setActive(active.filter((el) => el !== e.index))
    }

    const onTabOpen = (e: AccordionTabChangeEvent) => {
        setActive([...active, e.index])
    }

    return (
        <div>
            <Accordion multiple={true} activeIndex={[0]} onTabOpen={onTabOpen} onTabClose={onTabClose} collapseIcon=" "
                       expandIcon=" ">
                {data.map((el, index) => {
                    return <AccordionTab key={el.id} header={<div className={cn(styles.header, {
                        [styles.headerActive]: active.includes(index),
                    })}>
                        <div className={styles.titleBox}>
                            <span className={styles.number}>{el.id}</span>
                            {type ? <div style={{fontSize: 18, lineHeight: 1.2}}>{el.title}</div> : <Htag tag={'h3accord'}>{el.title}</Htag>}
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
}
;

