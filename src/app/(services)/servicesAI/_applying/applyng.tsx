import React from 'react';
import styles from './applying.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import Image from "next/image";
import {parserUsing} from "@/data/parserService";
import {ApplyingItem} from "@/app/(services)/servicesParsing/_applying/applyingItem";
import {CONTACTS, PRICE} from "@/const/routes";
import cn from "classnames";
import {ModalForForm} from "@/components/modalForForm";

interface ApplyingInterface {
    data: any
}

const icon = <Image
    src="/icons/warningCircle.svg"
    width={24}
    height={24}
    alt="icon"
/>

export const Applying = ({data}: ApplyingInterface) => {
    return (
        <section className={styles.main}>
            <div className={styles.leftBlock}>
                <div className={styles.subBlock}>
                    <div className={styles.title}>
                        <Htag tag={'h2'}>{data.title}</Htag>
                    </div>
                    <div className={styles.buttons}>
                        <ModalForForm
                            type={'catalog-form'}
                            header={'Оставьте заявку, и мы свяжемся с вами в ближайшее время'}
                            tag={data.title}
                            buttonProps={
                                {
                                    apperance: 'primary',
                                    size: 'large',
                                    type: 'submit',
                                    children: <Htag tag={'link'}>Связаться с нами</Htag>
                                }
                            }/>
                        <div className={styles.link}>
                            <Link href={PRICE}><Htag tag={'link'}>Узнать цены</Htag></Link>
                        </div>
                    </div>
                </div>
                <div className={styles.extraInfo}>
                    <div className={styles.eiIcon}>{icon}</div>
                    <div className={styles.eiDesc}>
                        <div className={styles.eiTitle}><Htag tag={'h7'}>Злоупотребление парсингом</Htag></div>
                        <div className={styles.eiText}>Неправомерное использование парсинга, например, для организации
                            DDOS-атак, является незаконным. Важно принимать меры защиты от таких атак.
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.rightBlock}>
                {Object.values(data.items).map((el: any) => {
                    return <ApplyingItem key={el.id} id={el.id} title={el.title} desc={el.text}/>
                })}
            </div>
            <div className={styles.buttonsMobile}>
                <ModalForForm
                    type={'catalog-form'}
                    header={'Оставьте заявку, и мы свяжемся с вами в ближайшее время'}
                    tag={data.title}
                    buttonProps={
                        {
                            apperance: 'primary',
                            size: 'large',
                            type: 'submit',
                            children: <Htag tag={'link'}>Связаться с нами</Htag>
                        }
                    }/>
                <div className={styles.link}>
                    <Link href={PRICE}><Htag tag={'link'}>Узнать цены</Htag></Link>
                </div>
            </div>
            <div className={styles.extraInfoMobile}>
                <div className={styles.eiIcon}>{icon}</div>
                <div className={styles.eiDesc}>
                    <div className={styles.eiTitle}><Htag tag={'h7'}>Злоупотребление парсингом</Htag></div>
                    <div className={styles.eiText}>Неправомерное использование парсинга, например, для организации
                        DDOS-атак, является незаконным. Важно принимать меры защиты от таких атак.
                    </div>
                </div>
            </div>
        </section>
    );
};

