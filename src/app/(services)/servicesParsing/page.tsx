import React from 'react';
import styles from './servicesParsing.module.sass'
import {TopSection} from "@/app/(services)/servicesParsing/_topSection";
import {SecondSection} from "@/app/(services)/servicesParsing/_secondSection";
import {Advantages} from "@/app/(services)/servicesParsing/_advantages";


const servicesParsing = () => {
    return (
        <div className={styles.main}>
            <TopSection/>
            <SecondSection/>
            <Advantages/>
        </div>
    );
};

export default servicesParsing;