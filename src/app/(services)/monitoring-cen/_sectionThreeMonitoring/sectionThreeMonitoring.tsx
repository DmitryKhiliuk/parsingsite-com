import React from 'react';
import styles from './sectionThreeMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";

interface TopImageMonitoringPropsType {
    data: {
        title: string
        text: string
        image: string
    }
}
export const SectionThreeMonitoring = ({data}:TopImageMonitoringPropsType) => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.topContent}>
                        <div className={styles.title}><Htag tag={'h2'}>{data.title}</Htag></div>
                        <div className={styles.leftBox}>
                            <div className={styles.text}>{data.text}</div>
                            <Link href={'#exampleMonitoring'} className={styles.button}>
                                <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}>
                                    <Htag tag={'link'}>Смотреть примеры работ</Htag>
                                </ButtonComponent>
                            </Link>
                        </div>
                    </div>
                    <div className={styles.image}>
                        <Image
                            src={data.image}
                            fill={true}
                            alt="monit"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
            </div>

        </section>
    );
};

