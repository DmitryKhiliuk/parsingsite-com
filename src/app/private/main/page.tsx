import React from 'react';
import styles from './main.module.sass'
import {Card} from "primereact/card";
import {Htag} from "@/components/Htag";
import {Divider} from "primereact/divider";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";

const Main = () => {
    return (
        <div className={styles.main}>
            <Card>
                <Htag tag={'h3'}>Web приложения</Htag>
                <Divider></Divider>
                <div className={styles.item}>
                    <div><Htag tag={'link'}>Проценка автозапчастей</Htag></div>
                    <Image
                        src={'/auto-parts.svg'}
                        //fill={true}
                        alt="about"
                        className={styles.img}
                        width={100}
                        height={100}
                        quality={100}
                    />
                    <div className={styles.buttonsWeb}>
                        <ButtonComponent type={'submit'} apperance={'primary'} size={'small'}><Htag
                            tag={'link'}>Перейти</Htag></ButtonComponent>
                        <ButtonComponent type={'submit'} apperance={'primary'} size={'small'}><Htag
                            tag={'link'}>Подробнее</Htag></ButtonComponent>
                    </div>
                </div>
            </Card>
            <Card>
                <Htag tag={'h3'}>Мониторинги</Htag>
                <Divider></Divider>
                <div className={styles.buttonsMonitor}>
                    <ButtonComponent type={'submit'} apperance={'primary'} size={'small'}><Htag
                        tag={'link'}>Скачать</Htag></ButtonComponent>
                    <ButtonComponent type={'submit'} apperance={'primary'} size={'small'}><Htag tag={'link'}>Скачать все</Htag></ButtonComponent>
                </div>
            </Card>
        </div>
    );
};

export default Main;