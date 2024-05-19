import React from 'react';
import styles from  './examplesWorksOfMobile.module.sass'
import {Htag} from "@/components/Htag";
import {Example} from "@/app/parsingceny/_example";




export const ExamplesWorksOfMobile = ({data}: any) => {
    return (
        <div className={styles.main}>
            <div className={styles.title}><Htag tag={'h2'}>Примеры работ с парсингом мобильных приложений.</Htag></div>
            <Example id={data}/>
        </div>
    );
};

