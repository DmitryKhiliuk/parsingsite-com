import React from 'react';
import styles from './serviceBodySection.module.sass'
import Image from "next/image"
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {ModalWrapper} from "@/components/modalWrapper";
import {ModalForForm} from "@/components/modalForForm";

interface ServiceBodySectionPropsType {
    element: number
    href: string
    data: any
}

// Компонент ServiceBodySection отвечает за вывод подробной информации об услуге
export const ServiceBodySection = ({element, href, data}: ServiceBodySectionPropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                {
                    <div className={styles.content}>
                        <div className={styles.info}>
                            <div className={styles.text}>
                                <Htag tag={'h3accord'}>{data.subtitle}</Htag>
                                <div className={styles.descripton}>
                                    {data.description}
                                </div>
                                <div className={styles.list}>
                                    {Object.values(data.list).map((item: any) => {
                                        return <div key={item.title} className={styles.item}>
                                            <div className={styles.titleBox}>
                                                <div className={styles.point}></div>
                                                <div className={styles.title}><Htag tag={'h4accord'}>{item.title}</Htag>
                                                </div>
                                            </div>
                                            <div className={styles.body}>
                                                {item.text}
                                            </div>
                                        </div>
                                    })}
                                </div>
                            </div>
                            <div className={styles.buttons}>
                                <ModalForForm
                                    type={'modal-form'}
                                    header={'Введите свой номер и в течение 15 минут наш менеджер вам перезвонит'}
                                    tag={data.name}
                                    buttonProps={
                                        {
                                            apperance: 'primary',
                                            size: 'large',
                                            type: 'button',
                                            children: <Htag tag={'link'}>Заказать услугу</Htag>
                                        }
                                    }/>
                                <Link href={href} className={styles.link}><Htag tag={'link'}>Узнать
                                    подробнее</Htag></Link>
                            </div>
                        </div>
                        <div className={styles.picture}>
                            <Image
                                src={data.url}
                                className={styles.img}
                                fill={true}
                                alt={`{img${element}`}
                                quality={100}
                            />
                        </div>
                    </div>
                }
            </div>
        </div>
    );
};
