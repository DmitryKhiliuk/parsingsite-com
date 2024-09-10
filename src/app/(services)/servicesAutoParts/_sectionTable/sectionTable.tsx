import React from 'react';
import styles from './sectionTable.module.sass'
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Htag} from "@/components/Htag";


interface SectionTableType {
    data: any
}

export const SectionTable = ({data}: SectionTableType) => {

    const dataTable: any = Object.values(data.content)

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}> <Htag tag={'h2'}>{data.title}</Htag></div>
                <DataTable value={dataTable} tableStyle={{ minWidth: '50rem' }} showGridlines rowHover={true}>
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

