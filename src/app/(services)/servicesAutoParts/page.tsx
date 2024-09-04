import React from 'react';
import {SectionMain} from "@/app/(services)/servicesAutoParts/_sectionMain";
import styles from './servicesAutoParts.module.sass'

const ServicesAutoParts = () => {
    return (
        <div className={styles.main}>
            <SectionMain/>
        </div>
    );
};

export default ServicesAutoParts;