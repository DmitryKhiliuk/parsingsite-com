'use client'
import React from 'react';
import styles from './catalogForm.module.sass'
import {InputText} from "primereact/inputtext";
import {InputMask} from "primereact/inputmask";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import {SubmitHandler, useForm} from "react-hook-form";
import {InputTextarea} from "primereact/inputtextarea";
import cn from "classnames";

interface CatalogFormPropsType {
    title: string
    component: 'catalog' | 'contacts' | 'price'
}

type Inputs = {
    name: string
    phone: string
    mail: string
    message?: string
}

export const CatalogForm = ({title, component}:CatalogFormPropsType) => {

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
        <div className={cn(styles.main, component === 'contacts' && styles.mainCont, component === 'price' && styles.mainPrice)}>
            <div className={cn(styles.title, component === 'contacts' && styles.titleCont)}><Htag tag={'h7'}>{title}</Htag></div>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
                <div className={styles.form}>
                    <label htmlFor="name"><Htag tag={'breadcrumbs'}>Имя</Htag></label>
                    <InputText id="name" aria-describedby="username-help"
                               placeholder={'Введите имя'} {...register("name")}
                               className={styles.input}/>
                </div>
                <div className={styles.form}>
                    <label htmlFor="phone"><Htag tag={'breadcrumbs'}>Телефон*</Htag></label>
                    <InputMask id="phone" mask="+7(999) 999-99-99" placeholder={'+7(___) ___-__-__'}
                               aria-describedby="username-help" {...register("phone", {required: true})}
                               className={styles.input}/>
                </div>
                <div className={styles.form}>
                    <label htmlFor="mail"><Htag tag={'breadcrumbs'}>Почта*</Htag></label>
                    <InputText id="mail" aria-describedby='mail'
                               placeholder={'info@gmail.com'} {...register("mail")}
                               className={styles.input}/>
                </div>
                {component === 'contacts' && <div className={styles.form}>
                    <label htmlFor="message"><Htag tag={'breadcrumbs'}>Ваше сообщение</Htag></label>
                    <InputTextarea id="message" aria-describedby='message'
                                   placeholder={'Введите ваше сообщение'} {...register("message")}
                                   className={styles.area}/>
                </div>}
                <input type="submit" style={{display: 'none'}}/>
                <div className={styles.button}>
                    <ButtonComponent apperance={'secondary'} size={'large'} type={'submit'}><Htag tag={'link'}>Отправить
                        заявку</Htag></ButtonComponent>
                </div>
                <div className={styles.agreement}>
                    <Htag tag={'breadcrumbs'}>Нажимая кнопку «Отправить заявку», вы даете согласие на обработку персональных данны</Htag>
                </div>

            </form>
        </div>
    );
};

