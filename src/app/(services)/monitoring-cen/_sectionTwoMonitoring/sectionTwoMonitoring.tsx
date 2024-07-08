import React from 'react';
import styles from './sectionTwoMonitoring.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";

interface TopImageMonitoringPropsType {
    data: {
        title: string
        text: string
        image: string
    }
}

export const SectionTwoMonitoring = ({data}:TopImageMonitoringPropsType) => {

    const htmlText = <div dangerouslySetInnerHTML={{ __html: data.text }}/>

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <Image
                            src={data.image}
                            fill={true}
                            alt="monit"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                    <div className={styles.rightContent}>
                        <div className={styles.title}>
                            <Htag tag={'h2'}>{data.title}</Htag>
                        </div>
                        <div className={styles.text}>
                            {htmlText}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};