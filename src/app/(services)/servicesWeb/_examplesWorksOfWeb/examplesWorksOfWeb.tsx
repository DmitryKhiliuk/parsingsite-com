import React from 'react';
import styles from  './examplesWorksOfWeb.module.sass'
import {Htag} from "@/components/Htag";
import {Example} from "@/app/parsingceny/_example";




export const ExamplesWorksOfWeb = ({data}: any) => {
    return (
        <div className={styles.main}>
            <div className={styles.title}><Htag tag={'h2'}>Примеры работ с WEB-приложениями</Htag></div>
            <Example id={data}/>
        </div>
    );
};

