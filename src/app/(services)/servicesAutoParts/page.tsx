import React from 'react';
import {SectionMain} from "@/app/(services)/servicesAutoParts/_sectionMain";
import styles from './servicesAutoParts.module.sass'

const ServicesAutoParts = () => {
    return (
        <div lassName={styles.main}>
            <SectionMain/>
        </div>
    );
};

export default ServicesAutoParts;