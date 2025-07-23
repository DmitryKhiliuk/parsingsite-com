import React from 'react';
import Image from "next/image";
import styles from './oneSection.module.sass';
import {Htag} from "@/components/Htag";
import {ServiceAiForm} from "@/app/(services)/serviceAI/_oneSection/serviceAIForm";
import {CrumbsType} from "@/types/types";
import {MAIN} from "@/const/routes";
import {BreadCrumbs} from "@/components/BreadCrumbs";

type OneSectionProps = {
    data: any
}

export const OneSection = ({data}: OneSectionProps) => {
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Заказать искусственный интеллект', url: ''},
    ]

    console.log(Object.values(data.list))
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <div><Htag tag={'h3'}>{data.main_title}</Htag></div>
                        <div style={{marginTop: 16, marginBottom: 11}}><Htag tag={'h7'}>{data.sub_title}</Htag></div>
                        <ol>
                            {Object.values(data.list).map((el: any, index: number) => {
                            return <div className={styles.item} key={index}><div className={styles.point}/>{el}</div>
                        })}
                        </ol>
                        <div>
                            <ServiceAiForm tasks={Object.values(data.tasks)}/>
                            <p className={styles.text}>Оставляя данные вы соглашаетесь с политикой обработки
                                персональных данных и публичной офертой</p>
                        </div>
                    </div>

                    <div className={styles.rightContent}>
                        <Image
                            src="/ai_pic/brain.png"
                            fill={true}
                            alt="brain"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
