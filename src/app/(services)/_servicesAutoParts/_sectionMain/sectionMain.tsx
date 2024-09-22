import React from 'react';
import styles from './sectionMain.module.sass'
import {Htag} from "@/components/Htag";
import {DynamicBlock} from "@/app/(services)/_servicesAutoParts/_sectionMain/dynamicBlock";

interface SectionMainInterface {
    data: any
}

export const SectionMain = ({data}:SectionMainInterface) => {
    return (
        <section className={styles.main}>
            <video autoPlay muted loop className={styles.video} >
                <source src="/_next-video/back_video.mp4" type="video/mp4"/>
            </video>
            <div className={styles.back}></div>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.title}>
                        <Htag tag={'h1title'}>{data.title}</Htag>
                        <div className={styles.dynamicBlock}>
                            <DynamicBlock data={data.dynamic_list}/>
                        </div>
                    </div>

                    <div className={styles.desc}>
                        {Object.values(data.List).map((el: any, index) => {
                            return <div key={index}>
                                <div className={styles.desc_title}><Htag tag={'h6'}>{el.title_1}</Htag></div>
                                <div className={styles.divider}></div>
                                <div className={styles.desc_text}>{el.text_1}</div>
                            </div>
                        })}
                    </div>
                </div>
            </div>
        </section>

    );
};

