import React from 'react';
import styles from './tenSection.module.sass';
import Image from "next/image";
import {Htag} from '@/components/Htag';
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import Phone from "../../../../../public/icons/phoneIcon.svg";
import {ModalWrapper} from "@/components/modalWrapper";

type PropsType = {
    dataSource: any
}

export const TenSection = ({dataSource}: PropsType) => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftBlock}>
                        <div className={styles.title}><Htag tag={'h2'}>{dataSource.title}</Htag></div>
                        <div className={styles.list}>
                            {Object.values(dataSource.list).map((item: any, index: number) => <div
                                className={styles.item} key={index}>
                                <div className={styles.point}></div>
                                <div className={styles.text}>{item}</div>
                            </div>)}
                        </div>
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
                    <div className={styles.rightBlock}>
                        <Image
                            src={'/ai_pic/sec_10_pic.png'}
                            alt="img"
                            fill={true}
                            className={styles.img}
                            quality={100}
                            //style={{borderRadius: 16, objectFit: 'contain'}}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

