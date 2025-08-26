import React from 'react';
import styles from './sectionTable.module.sass'
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Htag} from "@/components/Htag";


// Тип пропсов для компонента таблицы
interface SectionTableType {
    data: any
}

export const SectionTable = ({data}: SectionTableType) => {
    // Формируем массив данных для таблицы из контента
    const dataTable: any = Object.values(data.content)

    return (
        // Основной контейнер секции таблицы
        <div className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}> <Htag tag={'h2'}>{data.title}</Htag></div>
                {/* Компонент таблицы с колонками */}
                <DataTable value={dataTable} tableStyle={{ minWidth: '50rem' }} showGridlines rowHover={true}>
                    {/* Колонка: Наименование */}
                    <Column field="name" header="Наименование"></Column>
                    {/* Колонка: Преимущества */}
                    <Column field="advantage" header="Преимущества"></Column>
                    {/* Колонка: Как работает */}
                    <Column field="info" header="Как работает"></Column>
                    {/* Колонка: Объем сборки в сутки */}
                    <Column field="amount" header="Объем сборки в сутки"></Column>
                    {/* Колонка: Цена в месяц */}
                    <Column field="price" header="Цена в месяц"></Column>
                </DataTable>
            </div>
        </div>
    );
};
