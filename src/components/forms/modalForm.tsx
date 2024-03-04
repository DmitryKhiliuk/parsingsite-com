'use client'
import React from 'react';
import {SubmitHandler, useForm} from "react-hook-form"
import {InputText} from "primereact/inputtext";
import styles from './modalForm.module.sass'
import {InputMask} from "primereact/inputmask";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";

type Inputs = {
    name: string
    phone: string
}

export const ModalForm = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<Inputs>()
    const onSubmit: SubmitHandler<Inputs> = (data) => {
        console.log(data)
    }

    return (

        <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
            <div className={styles.form}>
                <label htmlFor="name"><p>Имя</p></label>
                <InputText id="name" aria-describedby="username-help" placeholder={'Введите имя'} {...register("name")}
                           className={styles.input}/>
            </div>
            <div className={styles.form}>
                <label htmlFor="phone"><p>Телефон*</p></label>
                <InputMask id="phone" mask="+7(999) 999-99-99" placeholder={'+7(___) ___-__-__'}
                           aria-describedby="username-help" {...register("phone", {required: true})}
                           className={styles.input}/>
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
