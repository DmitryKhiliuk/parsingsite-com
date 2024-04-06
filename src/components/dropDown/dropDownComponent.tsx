'use client'
import React, {useState} from 'react';
import styles from './dropDownComponent.module.sass'
import {Dropdown, DropdownChangeEvent} from "primereact/dropdown";

interface DropDownComponentPropsType {
    callBack: (selectedItem: {name: string, code: string }) => void
}

const items = [
    {name: 'по популярности', code: 'top'},
    {name: 'сначала новые', code: 'new'},
    {name: 'сначала старые', code: 'old'},
]

export const DropDownComponent = ({callBack}: DropDownComponentPropsType) => {

    const [selectedItem, setSelectedItem] = useState<string>('по популярности');

    const onChange = (e: DropdownChangeEvent) => {
        setSelectedItem(e.value)
        //callBack(selectedItem)
    }

    return (
        <div className="card flex justify-content-center">
            <Dropdown value={selectedItem} onChange={onChange}
                      options={items} optionLabel="name" style={{border: 'none'}}
                      placeholder="по популярности" className="w-full md:w-14rem" />
        </div>
    );
};

