import React from 'react';
import styles from './main.module.sass'
import {Card} from "primereact/card";
import {Htag} from "@/components/Htag";
import {Divider} from "primereact/divider";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";

const Main = () => {
    return (
        <div className={styles.main}>
            <Card>
                <Htag tag={'h3'}>Web приложения</Htag>
                <Divider></Divider>
                <div style={{display: 'flex', gap: '20px', flexWrap: 'wrap'}}>
                    <div className={styles.item}>
                        <div><Htag tag={'link'}>Проценка автозапчастей</Htag></div>
                        <Image
                            src={'/auto-parts.svg'}
                            //fill={true}
                            alt="about"
                            className={styles.img}
                            width={150}
                            height={150}
                            quality={100}
                        />

                        <div className={styles.buttonsWeb}>
                            <Link href={'/private/main'}><ButtonComponent type={'submit'} apperance={'primary'}
                                                                            size={'small'}><Htag
                                tag={'link'}>Перейти</Htag></ButtonComponent></Link>
                        </div>

                    </div>
                    <div className={styles.item}>
                            <div><Htag tag={'link'}>Распознавание картинок</Htag></div>
                            <Image
                                src={'/picture-position.svg'}
                                //fill={true}
                                alt="about"
                                className={styles.img}
                                style={{padding: 15}}
                                width={150}
                                height={150}
                                quality={100}
                            />

                            <div className={styles.buttonsWeb}>
                                <Link href={'/upload-service'}><ButtonComponent type={'submit'} apperance={'primary'}
                                                                                size={'small'}><Htag
                                    tag={'link'}>Перейти</Htag></ButtonComponent></Link>
                            </div>
                        </div>
                </div>
            </Card>
            <Card>
                <Htag tag={'h3'}>Мониторинги</Htag>
                <Divider></Divider>
                <div className={styles.buttonsMonitor}>
                    <ButtonComponent type={'submit'} apperance={'primary'} size={'small'}><Htag
                        tag={'link'}>Скачать</Htag></ButtonComponent>
                    <ButtonComponent type={'submit'} apperance={'primary'} size={'small'}><Htag tag={'link'}>Скачать
                        все</Htag></ButtonComponent>
                </div>
            </Card>
        </div>
    );
};

export default Main;