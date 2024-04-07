'use client'
import React from 'react';
import styles from './feedBackForm.module.sass'
import {Controller, SubmitHandler, useForm} from "react-hook-form"
import {Htag} from "@/components/Htag";
import {Rating} from "primereact/rating";
import {ButtonComponent} from "@/components/button";
import {InputText} from "primereact/inputtext";
import {InputTextarea} from "primereact/inputtextarea";

export const FeedBackForm = () => {

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
        control
    } = useForm()

    const onSubmit = (data) => {
        console.log(data)
    }

    return (
        <div className={styles.main}>
            <div><Htag tag={'h6'}>ПОДЕЛИТЕСЬ МНЕНИЕМ</Htag></div>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.formBox}>
                <div className={styles.formRate}>
                    <label htmlFor="rating"><Htag tag={'breadcrumbs'}>Ваша оценка*</Htag></label>
                    <Controller name="rating" control={control} rules={{required: true}}
                                render={({field, fieldState}) => (
                                    <Rating onChange={(e) => field.onChange(e.value)}
                                            value={field.value} cancel={false}
                                    />
                                )}/>

                </div>
                <div className={styles.inputBox}>
                    <div className={styles.formInput}>
                        <label htmlFor="name"><Htag tag={'breadcrumbs'}>Имя*</Htag></label>
                        <InputText id="name" aria-describedby="username-help"
                                   placeholder={'Введите имя'} {...register("name")}
                                   className={styles.input}/>
                    </div>
                    <div className={styles.formInput}>
                        <label htmlFor="mail"><Htag tag={'breadcrumbs'}>Почта*</Htag></label>
                        <InputText id="mail" aria-describedby='mail'
                                   placeholder={'info@gmail.com'} {...register("mail")}
                                   className={styles.input}/>
                    </div>
                </div>
                <div className={styles.formArea}>
                    <label htmlFor="message"><Htag tag={'breadcrumbs'}>Ваш отзыв</Htag></label>
                    <InputTextarea  id="message" aria-describedby='message'
                               placeholder={'Напишите пару слов о данной услуге ...'} {...register("message")}
                               className={styles.area}/>
                </div>
                <input type="submit" style={{display: 'none'}}/>
                <div className={styles.button}>
                    <ButtonComponent apperance={'primary'} size={'large'} type={'submit'}><Htag tag={'link'}>Написать отзыв</Htag></ButtonComponent>
                    <div className={styles.text}>
                        <Htag tag={'breadcrumbs'}>Нажимая кнопку «Написать отзыв», вы даете согласие на обработку персональных данных</Htag>
                    </div>

                </div>

            </form>
        </div>

    );
};

