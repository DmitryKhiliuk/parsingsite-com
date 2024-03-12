import React from 'react';
import styles from './serviceHeadSection.module.sass'
import {Htag} from "@/components/Htag";
import {dataDetail} from "@/data/dataServiceDetail";

interface ServiceHeadSectionPropsType {
    element: number
}

export const ServiceHeadSection = ({element}: ServiceHeadSectionPropsType) => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.title}>
                        <div className={styles.numb}>
                            <Htag tag={'h5'}>{`0${element+1}`}</Htag>
                        </div>
                        <Htag tag={'h6'}>{dataDetail[element].name.toUpperCase()}</Htag>
                    </div>
                    <div className={styles.label}>
                        <span></span>
                        <Htag tag={'h7'}>НАШИ УСЛУГИ</Htag>
                    </div>
                </header>
            </div>
        </section>
    );
};

