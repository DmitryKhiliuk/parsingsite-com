import React from 'react';
import styles from './serviceBodySection.module.sass'
import Image from "next/image"
import {dataDetail} from "@/data/dataServiceDetail";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";

interface ServiceBodySectionPropsType {
    element: number
}
export const ServiceBodySection = ({element}: ServiceBodySectionPropsType) => {

    const colImg = <Image
        src="/tableColumn.svg"
        width={768}
        height={548}
        alt="colImg"
    />

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                {
                    <div className={styles.content}>
                        <div className={styles.info}>
                            <div className={styles.text}>
                                <div className={styles.descripton}>
                                    {dataDetail[element].description}
                                </div>
                                <div className={styles.list}>
                                    {dataDetail[element].list.map((item) => {
                                        return <div key={item.title} className={styles.item}>
                                            <div className={styles.titleBox}>
                                                <div className={styles.point}></div>
                                                <div className={styles.title}><Htag tag={'h7'}>{item.title}</Htag></div>
                                            </div>
                                            <div className={styles.body}>
                                                {item.text}
                                            </div>
                                        </div>
                                    })}
                                </div>
                            </div>
                            <div className={styles.buttons}>
                                <ButtonComponent apperance={'primary'} size={'large'} type={'button'}><Htag tag={'link'}>Заказать услугу</Htag></ButtonComponent>
                                <Link href={'#'} className={styles.link}><Htag tag={'link'}>Узнать подробнее</Htag></Link>
                            </div>
                        </div>
                        <div className={styles.picture}>
                            <Image
                                src={dataDetail[element].url}
                                className={styles.img}
                                fill={true}
                                objectFit={'cover'}
                                alt="colImg"
                                quality={100}
                            />
                        </div>
                    </div>
                }
            </div>
        </div>
    );
};

