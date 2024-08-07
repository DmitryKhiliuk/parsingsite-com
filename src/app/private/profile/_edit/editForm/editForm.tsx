import React, {useRef} from 'react';
import styles from "@/components/forms/modalForm.module.sass";
import {InputText} from "primereact/inputtext";
import {SubmitHandler, useForm} from "react-hook-form";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import {getCookie} from "cookies-next";
import {Toast} from "primereact/toast";
import useSWRMutation from "swr/mutation";
import {GF, HOST, PRIVATE, WP} from "@/const/routes";
import {router} from "next/client";
import {useRouter} from "next/navigation";

interface EditFormPropsType {
    data: any;
    wooData: any;
    callBack: (value: boolean) => void
    type: 'topFormProfile' | 'secondFormProfile'
}

type Inputs = any


export const EditForm = ({data, wooData, callBack, type}:EditFormPropsType) => {

    const token = getCookie('pstoken');
    const toast = useRef<Toast>(null);
    const router = useRouter()

    const showSuccess = () => {
        toast.current?.show({severity:'success', summary: 'Success', detail:'Изменения сохранены', life: 3000});
    }

    const showError = (data) => {
        toast.current?.show({severity:'error', summary: 'Error', detail: `${data}`, life: 3000});
    }

    async function changeData(url, { arg }: { arg: any}) {
        const res = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(arg),
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        })
        if (res.ok) {
            showSuccess()
            setTimeout(() => callBack(false), 2000)
            location.reload()
        }
        else showError(data.message)
        return res
    }

    async function changeDataWooCommerce(url, { arg }: { arg: any}) {
        const res = await fetch(url, {
            method: 'PUT',
            body: JSON.stringify(arg),
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        })
        const data = await res.json()
        console.log(data)
        if (res.ok) {
            showSuccess()
            setTimeout(() => callBack(false), 2000)
            location.reload()
        }
        else {
            showError(data.message)
        }
        console.log(data)
        return data
    }

    const { trigger } = useSWRMutation(type === 'topFormProfile'?`${WP}/users/${data.id}?context=edit` : `${HOST}/customers/${data.id}`, 'topFormProfile' ? changeData : changeDataWooCommerce)
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<Inputs>()

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const request = type === 'topFormProfile' ? data : {billing: data}
        try {
            const result = await trigger(request)

        } catch (e) {
        }
        console.log(data)
    }

    const formAttributes = [
        {label: 'Имя', value: 'first_name', placeholder: 'Введите имя', type: 'text'},
        {label: 'Фамилия', value: 'last_name', placeholder: 'Введите фамилию', type: 'text'},
        {label: 'Email', value: 'email', placeholder: 'Введите email', type: 'email'},

    ]

    const formDataUserAttributes = [
        {label: 'Имя', value: 'first_name', placeholder: 'Введите имя', type: 'text'},
        {label: 'Фамилия', value: 'last_name', placeholder: 'Введите фамилию', type: 'text'},
        {label: 'Компания', value: 'company', placeholder: 'Введите компанию', type: 'text'},
        {label: 'Адрес:', value: 'address_1', placeholder: 'Введите адрес', type: 'text'},
        {label: 'Дополнения к адресу:', value: 'address_2', placeholder: 'Введите дополнение к адресу', type: 'text'},
        {label: 'Город:', value: 'city', placeholder: 'Введите город', type: 'text'},
        {label: 'Почтовый индекс:', value: 'postcode', placeholder: 'Введите почтовый индекс', type: 'text'},
        {label: 'Страна/регион:', value: 'country', placeholder: 'Введите страну/регион', type: 'text'},
        {label: 'Область / район:', value: 'state', placeholder: 'Введите Область / район', type: 'text'},
        {label: 'Телефон:', value: 'phone', placeholder: 'Введите телефон', type: 'text'},
        {label: 'Email', value: 'email', placeholder: 'Введите email', type: 'email'},
    ]

    const setAttributes = () => {
        if (type === 'topFormProfile') {
            return formAttributes
        }
        if (type === 'secondFormProfile') {
            return formDataUserAttributes
        }
        return formAttributes
    }

    const attributes = setAttributes()
    console.log(wooData.billing)
    const getRenderForms = () => {
        if (type === 'topFormProfile') {
            return formAttributes.map((el) => {
                return <div key={el.value} className={styles.form}>
                    <label htmlFor={el.value}><p>{el.label}</p></label>
                    <InputText id={el.value} aria-describedby="username-help"
                               placeholder={el.placeholder} defaultValue={data[el.value]} {...register(el.value)}
                               className={styles.input} type={el.type}/>
                </div>
            })
        }
        if (type === 'secondFormProfile') {
            return formDataUserAttributes.map((el) => {
                return <div key={el.value} className={styles.form}>
                    <label htmlFor={el.value}><p>{el.label}</p></label>
                    <InputText id={el.value} aria-describedby="username-help"
                               placeholder={el.placeholder} defaultValue={wooData.billing[el.value]} {...register(el.value)}
                               className={styles.input} type={el.type}/>
                </div>
            })
        }
    }
    return (
        <>
            <Toast ref={toast} position="bottom-center"/>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
                {getRenderForms()}
                <div className={styles.button}>
                    <ButtonComponent apperance={'secondary'} size={'small'} type={'submit'}><Htag tag={'link'}>Сохранить</Htag></ButtonComponent>
                </div>
            </form>
        </>

    );
};

