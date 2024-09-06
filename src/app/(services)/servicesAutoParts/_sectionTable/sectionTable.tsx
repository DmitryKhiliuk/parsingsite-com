import React from 'react';
import styles from './sectionTable.module.sass'
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Htag} from "@/components/Htag";


const data = [
    {
        name: 'emex',
        advantage: 'dadasdas asdasdasd asdasdasd asdasda asdasd',
        info: 'dasdasdasdasda',
        amount: '1000',
        price: '3000$'
    },
    {
        name: 'zzap',
        advantage: 'dadasdas asdasdasd asdasdasd ',
        info: 'dasd11111111',
        amount: '10002',
        price: '4000$'
    },
    {
        name: 'avtorinok',
        advantage: 'dadasdas asdasdasd ',
        info: 'dasda',
        amount: '100',
        price: '1000$'
    }
]

export const SectionTable = () => {
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}> <Htag tag={'h2'}>Расчет стоимости</Htag></div>
                <DataTable value={data} tableStyle={{ minWidth: '50rem' }} showGridlines rowHover={true}>
                    <Column field="name" header="Наименование"></Column>
                    <Column field="advantage" header="Преимущества"></Column>
                    <Column field="info" header="Как работает"></Column>
                    <Column field="amount" header="Объем сборки в сутки"></Column>
                    <Column field="price" header="Цена в месяц"></Column>
                </DataTable>
            </div>
        </div>
    );
};

