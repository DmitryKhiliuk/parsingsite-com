import React from 'react';
import {SectionMain} from "@/app/(services)/servicesAutoParts/_sectionMain";
import styles from './servicesAutoParts.module.sass'
import {SectionBook} from "@/app/(services)/servicesAutoParts/_sectionBook";
import {SectionCards} from "@/app/(services)/servicesAutoParts/_sectionCards";
import {SectionTable} from "@/app/(services)/servicesAutoParts/_sectionTable";
import {OrderParser} from "@/app/_orderParser";
import {SectionInterBlocks} from "@/app/(services)/servicesAutoParts/_sectionInterBlocks";


const ServicesAutoParts = () => {
    return (
        <div className={styles.main}>
            <SectionMain/>
            <SectionBook/>
            <SectionInterBlocks/>
            <SectionCards/>
            <SectionTable/>
            <OrderParser visible={false}/>
        </div>
    );
};

export default ServicesAutoParts;