import React from 'react';
import styles from  './examplesWorksOfWeb.module.sass'
import {Htag} from "@/components/Htag";
import {Example} from "@/app/parsingceny/_example";




export const ExamplesWorksOfWeb = () => {
    return (
        <div className={styles.main}>
            <div className={styles.title}><Htag tag={'h2'}>Примеры работ с WEB-приложениями</Htag></div>
            <Example id={[2022,1167,268,1821]}/>
        </div>
    );
};

