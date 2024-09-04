import React from 'react';
import {SectionMain} from "@/app/(services)/servicesAutoParts/_sectionMain";
import styles from './servicesAutoParts.module.sass'
import {SectionBook} from "@/app/(services)/servicesAutoParts/_sectionBook";
import {SectionCards} from "@/app/(services)/servicesAutoParts/_sectionCards";


const ServicesAutoParts = () => {
    return (
        <div className={styles.main}>
            <SectionMain/>
            <SectionBook/>
            <SectionCards/>
        </div>
    );
};

export default ServicesAutoParts;