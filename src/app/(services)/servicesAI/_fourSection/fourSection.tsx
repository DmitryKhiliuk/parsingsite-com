'use client';
import {Htag} from '@/components/Htag';
import styles from './fourSection.module.sass';
import Image from "next/image";
import React, {useState} from "react";
import {ServiceMenu} from "@/components/serviceMenu";
import {ButtonComponent} from "@/components/button";
import Phone from "../../../../../public/icons/phoneIcon.svg";
import Link from "next/link";
import {ModalWrapper} from "@/components/modalWrapper";


type PropsType = {
    dataSource: any
}

export const FourSection = ({dataSource}: PropsType) => {

    const navData = Object.values(dataSource).map((el: any) => ({name: el.title, code: el.title}))

    const [active, setActive] = useState<number>(navData[0].code);
    const currentData: any = Object.values(dataSource).find((item: any) => item.title === active);
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.block}>
                    {/* Заголовок секции */}
                    <div className={styles.title}><Htag tag={'h3'}>Внедрение ИИ в бизнес: 3 ключевых этапа</Htag></div>
                    <div className={styles.content}>
                        {/* Блок с изображением сертификата */}
                        <div className={styles.picture}>
                            <div className={styles.shadow}></div>
                            <Image
                                src={currentData.image || "/ai_pic/certificate.jpg"}
                                alt="certificate"
                                className={styles.img}
                                width={450}
                                height={300}
                                quality={100}
                                style={{ borderRadius: 16, objectFit: 'contain' }}
                            />
                        </div>
                        {/* Динамический контент: меню, этапы, цена, кнопки */}
                        <div className={styles.dynamic_content}>
                            {/* Меню этапов внедрения */}
                            <ServiceMenu navData={navData} active={active} setActive={setActive}/>
                            {/* Подзаголовок текущего этапа */}
                            <div className={styles.subtitle}><Htag tag={'h7'}>{currentData?.title}</Htag></div>
                            {/* Список этапов внедрения */}
                            <ol className={styles.list}>
                                {Object.values(currentData.list).map((item: any, index) => (
                                    <li key={index} className={styles.item}>
                                        <div className={styles.numb}>{index + 1 + '.'}</div>
                                        <div>{item}</div>
                                    </li>
                                ))}
                            </ol>
                            {/* Блок с ценой и сроком */}
                            <div className={styles.price}>
                                <div>
                                    От <span className={styles.price_numb}>{currentData.price}</span> / от 10 дней
                                </div>
                            </div>
                            {/* Призыв к действию */}
                            <div className={styles.text}>
                                <Htag tag={'link'}>Закажите прямой СЕЙЧАС!</Htag>
                            </div>
                            {/* Кнопки для связи и открытия модального окна */}
                            <div className={styles.buttons}>
                                <Link href={'tel:+7(989)190-27-19'} className={styles.button}>
                                    <ButtonComponent apperance={'primary'} size={'large'} type={'button'}>
                                        <div className={styles.buttonBox}>
                                            <Phone className={styles.icon}/>
                                            <Htag
                                                tag={'link'}>+7(989)190-27-19
                                            </Htag>
                                        </div>
                                    </ButtonComponent>
                                </Link>
                                <ModalWrapper title={'Написать нам'} apperance={'primary'} typeLink={'link'}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
