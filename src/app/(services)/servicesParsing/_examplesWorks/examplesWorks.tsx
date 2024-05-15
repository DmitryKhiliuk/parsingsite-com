import React from 'react';
import styles from  './examplesWorks.module.sass'
import {Htag} from "@/components/Htag";
import {Example} from "@/app/parsingceny/_example";




export const ExamplesWorks = () => {
    return (
        <div className={styles.main}>
            <div className={styles.title}><Htag tag={'h2'}>Примеры работ с парсингом сайтов</Htag></div>
            <Example id={[2022,1167,268,1821]}/>
        </div>
    );
};

