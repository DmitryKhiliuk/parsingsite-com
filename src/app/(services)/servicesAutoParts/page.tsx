import React from 'react';
import {SectionMain} from "@/app/(services)/servicesAutoParts/_sectionMain";
import styles from './servicesAutoParts.module.sass'
import {SectionBook} from "@/app/(services)/servicesAutoParts/_sectionBook";

const ServicesAutoParts = () => {
    return (
        <div className={styles.main}>
            <SectionMain/>
            <SectionBook/>
        </div>
    );
};

export default ServicesAutoParts;