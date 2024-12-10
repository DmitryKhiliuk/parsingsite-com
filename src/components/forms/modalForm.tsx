'use client'
import React, {useRef, useState} from 'react';
import {Controller, SubmitHandler, useForm} from "react-hook-form"
import {InputText} from "primereact/inputtext";
import styles from './modalForm.module.sass'
import {InputMask} from "primereact/inputmask";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import useSWRMutation from 'swr/mutation'
import {Toast} from "primereact/toast";
import {GF} from "@/const/routes";
import {PhoneInput} from "react-international-phone";
import {log} from "node:util";

type Inputs = {
    name: string
    phone: string
}

interface ModalFormPropsType {
    callBack: (value: boolean) => void
    page?: string
}



export const ModalForm = ({callBack, page}:ModalFormPropsType) => {

    const toast = useRef<Toast>(null);


    const showSuccess = () => {
        toast.current?.show({severity:'success', summary: 'Success', detail:'Заявка отправлена', life: 3000});
    }

    const showError = () => {
        toast.current?.show({severity:'error', summary: 'Error', detail:'Произошла ошибка', life: 3000});
    }

    async function setData(url, { arg }: { arg: any}) {
        const res = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(arg)
        })
        if (res.ok) {
            showSuccess()
            setTimeout(() => callBack(false), 2000)
        }
        else showError()
        return res
    }

    const { trigger } = useSWRMutation(`${GF}/call`, setData)

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        control
    } = useForm<Inputs>()
    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        try {
            const result = await trigger({ "form_id": 2,  "form_data": {
                    "4.3": {
                        "field_name": "\u0418\u043c\u044f (\u0418\u043c\u044f)",
                        "field_value": `${data.name}`,
                        "field_type": "name" },
                    "6": { "field_name": "\u0422\u0435\u043b\u0435\u0444\u043e\u043d",
                        "field_value": `${data.phone}` ,
                        "field_type": "телефон" },
                    "7": { "field_name": "\u0422\u0435\u0433",
                        "field_value": `${page}`,
                        "field_type": "text" }
                }}, /* options */)

        } catch (e) {
        }
    }



    return (

        <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
            <Toast ref={toast} position="bottom-center"/>
            <div className={styles.form}>
                <label htmlFor="name"><p>Имя</p></label>
                <InputText id="name" aria-describedby="username-help" placeholder={'Введите имя'} {...register("name")}
                           className={styles.input}/>
            </div>
            <div className={styles.form}>
                <label htmlFor="phone"><p>Телефон*</p></label>
                <Controller
                    name="phone"
                    control={control}
                    rules={{
                        required: 'Phone number is required', // Поле обязательно
                        validate: value => value.length > 10 || 'Phone number is not valid',
                    }}
                    render={({ field }) => (
                        <div>
                            <PhoneInput
                                {...field}
                                defaultCountry="ru"
                                onChange={field.onChange}
                                value={field.value}
                                placeholder="Enter phone number"
                            />
                        </div>
                    )}
                />
            </div>

            {errors.phone && <span>This field is required</span>}
            <input type="submit" style={{display: 'none'}}/>
            <div className={styles.button}>
                <ButtonComponent apperance={'secondary'} size={'large'} type={'submit'}><Htag tag={'link'}>Отправить
                    заявку</Htag></ButtonComponent>
            </div>
            <div className={styles.agreement}>
                <p>Нажимая кнопку «Отправить заявку», вы даете согласие на обработку персональных данных</p>
            </div>

        </form>
    )
}
