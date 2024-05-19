'use client'
import React, {useRef} from 'react';
import styles from './feedBackForm.module.sass'
import {Controller, useForm} from "react-hook-form"
import {Htag} from "@/components/Htag";
import {Rating} from "primereact/rating";
import {ButtonComponent} from "@/components/button";
import {InputText} from "primereact/inputtext";
import {InputTextarea} from "primereact/inputtextarea";
import {Toast} from "primereact/toast";
import useSWRMutation from "swr/mutation";
import {GF, HOST} from "@/const/routes";
import OAuth from "oauth-1.0a";
import crypto from "crypto";
import {oauth} from "@/utils/oauth";

interface FeedBackForm {
    id: string
}

type Inputs = {
    rating: number,
    name: string
    mail: string
    message?: string
}

export const FeedBackForm = ({id}: FeedBackForm) => {

    const toast = useRef<Toast>(null);


    const showSuccess = () => {
        toast.current?.show({severity: 'success', summary: 'Success', detail: 'Спасибо за отзыв!', life: 3000});
    }

    const showError = () => {
        toast.current?.show({severity: 'error', summary: 'Error', detail: 'Произошла ошибка', life: 3000});
    }

    async function setProductMessage(url, {arg}: { arg: any }) {

        /*const oauth = new OAuth({
            consumer: {
                key: 'ck_2b29dc0675bd7e8580f87c975bf0abc7ed2cf94a',
                secret: 'cs_eb98bf78ee9ff45dbcf17b140c98dfac06f3dafc',
            },
            signature_method: 'HMAC-SHA1',
            hash_function(base_string, key) {
                return crypto
                    .createHmac('sha1', key)
                    .update(base_string)
                    .digest('base64');
            },
        });*/

        const requestData = {
            url,
            method: 'POST',
            body: JSON.stringify(arg)
        };

        const headers = oauth.toHeader(oauth.authorize(requestData));

        console.log(headers)

        const res = await fetch(url, {
            headers: {
                Authorization: headers['Authorization'],
                "Content-Type": "application/json"

            },
            method: 'POST',
            body: JSON.stringify(arg)
        })
        if (res.ok) {
            showSuccess()
        } else showError()
        return res
    }

    const {trigger} = useSWRMutation(`${HOST}/products/reviews`, setProductMessage)

    const {
        register,
        handleSubmit,
        watch,
        formState: {errors},
        control
    } = useForm<Inputs>()

    const onSubmit = async (data) => {
        try {
            const result = await trigger({
                "product_id": +id,
                "review": data.message,
                "reviewer": data.name,
                "reviewer_email": data.mail,
                "rating": data.rating,
            })

        } catch (e) {
            console.log(e)
        }
    }

    console.log(errors)
    return (
        <div className={styles.main}>
            <div><Htag tag={'h6'}>ПОДЕЛИТЕСЬ МНЕНИЕМ</Htag></div>
            <Toast ref={toast} position="bottom-center"/>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.formBox}>
                <div className={styles.formRate}>
                    <label htmlFor="rating"><Htag tag={'breadcrumbs'}>Ваша оценка*</Htag></label>
                    <Controller name="rating" control={control} rules={{required: "Это поле обязательно"}}
                                render={({field, fieldState}) => (
                                    <Rating onChange={(e) => field.onChange(e.value)}
                                            value={field.value} cancel={false}
                                    />
                                )}/>
                    <div style={{color: 'red'}}>{errors.rating?.message}</div>
                </div>
                <div className={styles.inputBox}>
                    <div className={styles.formInput}>
                        <label htmlFor="name"><Htag tag={'breadcrumbs'}>Имя*</Htag></label>
                        <InputText id="name" aria-describedby="username-help"
                                   placeholder={'Введите имя'}
                                   {...register("name", {required: "Это поле обязательно"})}
                                   className={styles.input}/>
                        <div style={{color: 'red'}}>{errors.name?.message}</div>
                    </div>
                    <div className={styles.formInput}>
                        <label htmlFor="mail"><Htag tag={'breadcrumbs'}>Почта*</Htag></label>
                        <InputText id="mail" aria-describedby='mail'
                                   placeholder={'info@gmail.com'}
                                   {...register("mail", {
                                       pattern: {value: /@/, message: 'не корректный email'},
                                       required: "Это поле обязательно"
                                   })}
                                   className={styles.input}/>
                        <div style={{color: 'red'}}>{errors.mail?.message}</div>
                    </div>
                </div>
                <div className={styles.formArea}>
                    <label htmlFor="message"><Htag tag={'breadcrumbs'}>Ваш отзыв</Htag></label>
                    <InputTextarea id="message" aria-describedby='message'
                                   placeholder={'Напишите пару слов о данной услуге ...'} {...register("message")}
                                   className={styles.area}/>
                </div>
                <input type="submit" style={{display: 'none'}}/>
                <div className={styles.button}>
                    <ButtonComponent apperance={'primary'} size={'large'} type={'submit'}><Htag tag={'link'}>Написать
                        отзыв</Htag></ButtonComponent>
                    <div className={styles.text}>
                        <Htag tag={'breadcrumbs'}>Нажимая кнопку «Написать отзыв», вы даете согласие на обработку
                            персональных данных</Htag>
                    </div>

                </div>

            </form>
        </div>

    );
};

