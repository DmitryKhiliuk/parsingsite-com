import React from 'react';
import styles from  './examplesWorksOfMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {Example} from "@/app/parsingceny/_example";



export const ExamplesWorksOfMonitoring = () => {
    return (
        <div className={styles.main}>
            <div className={styles.title}><Htag tag={'h2'}>Примеры работ с мониторингом цен</Htag></div>
            <Example id={[1674,1473,303,2028]}/>
        </div>
    );
};

