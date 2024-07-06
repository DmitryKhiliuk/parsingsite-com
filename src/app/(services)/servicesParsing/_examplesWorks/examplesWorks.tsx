import React from 'react';
import styles from  './examplesWorks.module.sass'
import {Htag} from "@/components/Htag";
import {Example} from "@/app/parsingceny/_example";




export const ExamplesWorks = ({data}: any) => {
    return (
        <div className={styles.main} id="examples-works">
            <div className={styles.title}><Htag tag={'h2'}>Примеры работ с парсингом сайтов</Htag></div>
            <Example id={data}/>
        </div>
    );
};

