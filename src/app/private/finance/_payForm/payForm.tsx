'use client'
import React from 'react';
import styles from './payForm.module.sass'
import {InputText} from "primereact/inputtext";
import {SubmitHandler, useForm} from "react-hook-form";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";

interface Input {
    pay: any
}

type PayForm = {
    active: string
}

export const PayForm = ({active}:PayForm) => {

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm<Input>()

    const onSubmit: SubmitHandler<Input> = async (data) => {
        reset()
        try {
            //const result = await trigger(request)

        } catch (e) {
        }
        console.log(data)
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
            <div className={styles.form}>
                <label htmlFor={'pay'}/>
                <InputText min={0} id={'pay'} aria-describedby="username-help"
                           placeholder={'Введите сумму'}  {...register('pay', {
                                valueAsNumber: true,
                                validate: (value) => value > 0,
                },)}
                           className={styles.input} type={'number'}/>
            </div>
            <div className={styles.button}>
                <ButtonComponent apperance={active?'secondary':'ghost'} size={'small'} type={'submit'}><Htag tag={'link'}>Пополнить</Htag></ButtonComponent>
            </div>
        </form>
    );
};

