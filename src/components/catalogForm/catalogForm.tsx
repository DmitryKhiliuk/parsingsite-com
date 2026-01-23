'use client'
import React, {useRef, useState} from 'react';
import styles from './catalogForm.module.sass'
import {InputText} from "primereact/inputtext";
import {InputMask} from "primereact/inputmask";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import {SubmitHandler, useForm, Controller} from "react-hook-form";
import {InputTextarea} from "primereact/inputtextarea";
import cn from "classnames";
import useSWRMutation from "swr/mutation";
import {GF} from "@/const/routes";
import {Toast} from "primereact/toast";
import {PhoneInput} from 'react-international-phone';
import 'react-international-phone/style.css';
import {Checkbox} from "primereact/checkbox";
import {logAppDirError} from "next/dist/server/dev/log-app-dir-error";
import {WarningCookies} from "@/components/warningCookies";
import {OverlayPanel} from "primereact/overlaypanel";
import {sendToBitrix} from "../../utils/sendToBitrix";

interface CatalogFormPropsType {
    title: string
    component: 'catalog' | 'contacts' | 'price' | 'service'
    idTag: string
    callBack?: (value: boolean) => void
}

type Inputs = {
    name: string
    phone: string
    mail: string
    message?: string
    accept: boolean
}

export const CatalogForm = ({title, component, idTag, callBack}: CatalogFormPropsType) => {

    const toast = useRef<Toast>(null);


    const showSuccess = () => {
        toast.current?.show({severity: 'success', summary: 'Success', detail: 'Заявка отправлена', life: 3000});
    }

    const showError = () => {
        toast.current?.show({severity: 'error', summary: 'Error', detail: 'Произошла ошибка', life: 3000});
    }

    async function setProductMessage(url, {arg}: { arg: any }) {
        const res = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(arg)
        })
        if (res.ok) {
            showSuccess()
            if (callBack) setTimeout(() => callBack(false), 2000)
        } else showError()
        return res
    }

    const {trigger} = useSWRMutation(`${GF}/product`, setProductMessage)

    const {
        register,
        handleSubmit,
        watch,
        formState: {errors, isSubmitting},
        control,
        reset
    } = useForm<Inputs>()

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const formId = component === 'contacts' ? 1 : 3
        try {
            if (component === 'catalog' || component === 'price') {
                const result = await trigger({
                    "form_id": 3, "form_data": {
                        "1": {
                            "field_name": "\u0418\u043c\u044f",
                            "field_value": `${data.name}`,
                            "field_type": "text"
                        },
                        "3": {
                            "field_name": "\u0422\u0435\u043b\u0435\u0444\u043e\u043d",
                            "field_value": `${data.phone}`,
                            "field_type": "text"
                        },
                        "4": {
                            "field_name": "\u041f\u043e\u0447\u0442\u0430",
                            "field_value": `${data.mail}`,
                            "field_type": "text"
                        },
                        "5": {
                            "field_name": "\u0411\u0435\u0437 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u044f",
                            "field_value": `${idTag}`,
                            "field_type": "text"
                        },
                        "6.1": {
                            "field_name": "\u0421\u043e\u0433\u043b\u0430\u0441\u0438\u0435 \u043d\u0430 \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u043a\u0443 \u043f\u0435\u0440\u0441\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0445 \u0434\u0430\u043d\u043d\u044b\u0445",
                            "field_value": `${data.accept}`,
                            "field_type": "checkbox"
                        }
                    }
                })
            }
            if (component === 'contacts') {
                const result = await trigger({
                    "form_id": 1, "form_data": {
                        "4.3": {
                            "field_name": "\u0418\u043c\u044f (\u0418\u043c\u044f)",
                            "field_value": `${data.name}`,
                            "field_type": "name"
                        },
                        "6": {
                            "field_name": "\u0422\u0435\u043b\u0435\u0444\u043e\u043d",
                            "field_value": `${data.phone}`,
                            "field_type": "phone"
                        },
                        "11": {
                            "field_name": "Email",
                            "field_value": `${data.mail}`,
                            "field_type": "email"
                        },
                        "12": {
                            "field_name": "tag",
                            "field_value": `${idTag}` || '',
                            "field_type": "text"
                        },
                        "9": {
                            "field_name": "\u0417\u0430\u0434\u0430\u0447\u0430",
                            "field_value": `${data.message}`,
                            "field_type": "textarea"
                        },
                        "10.1": { "field_name": "\u0421\u043e\u0433\u043b\u0430\u0441\u0438\u0435 \u043d\u0430 \u043e\u0431\u0440\u0430\u0431\u043e\u0442\u043a\u0443 \u043f\u0435\u0440\u0441\u043e\u043d\u0430\u043b\u044c\u043d\u044b\u0445 \u0434\u0430\u043d\u043d\u044b\u0445 (\u0421\u043e\u0433\u043b\u0430\u0441\u0438\u0435)", "field_value": `${data.accept}`, "field_type": "consent" },
                    }
                })
            }
            sendToBitrix(formId, data, idTag)
            reset()
        } catch (e) {
        }
    }

    const link = <WarningCookies text={'условия обработки персональных данных'}/>

    const op = useRef<any>(null)
    return (
        <div
            className={cn(styles.main, component === 'contacts' && styles.mainCont, component === 'price' && styles.mainPrice)}>
            <div className={cn(styles.title, component === 'contacts' && styles.titleCont)}><Htag
                tag={'h7'}>{title}</Htag></div>
            <Toast ref={toast} position="bottom-center"/>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
                <div className={styles.form}>
                    <label htmlFor="name"><Htag tag={'breadcrumbs'}>Имя</Htag></label>
                    <InputText id="name" aria-describedby="username-help"
                               placeholder={'Введите имя'} {...register("name")}
                               className={styles.input}/>
                </div>
                <div className={styles.form}>
                    <label htmlFor="phone"><Htag tag={'breadcrumbs'}>Телефон*</Htag></label>
                    {/* <InputMask id="phone" mask="+7(999) 999-99-99" placeholder={'+7(___) ___-__-__'}
                               aria-describedby="username-help" {...register("phone", {required: "Это поле обязательно"})}
                               className={styles.input}/>*/}
                    <Controller
                        name="phone"
                        control={control}
                        rules={{
                            required: 'Phone number is required', // Поле обязательно
                            validate: value => value.length > 10 || 'Phone number is not valid',
                        }}
                        render={({field}) => (
                            <div>
                                <PhoneInput
                                    {...field}
                                    defaultCountry="ru"
                                    onChange={field.onChange}
                                    value={field.value}
                                />
                            </div>
                        )}
                    />
                </div>
                <div className={styles.form}>
                    <label htmlFor="mail"><Htag tag={'breadcrumbs'}>Почта*</Htag></label>
                    <InputText id="mail" aria-describedby='mail'
                               placeholder={'info@gmail.com'} {...register("mail", {
                        pattern: {
                            value: /@/,
                            message: 'не корректный email'
                        }, required: "Это поле обязательно"
                    })}
                               className={styles.input}/>
                    <div style={{color: 'red'}}>{errors.mail?.message}</div>
                </div>
                {component === 'contacts' && <div className={styles.form}>
                    <label htmlFor="message"><Htag tag={'breadcrumbs'}>Ваше сообщение</Htag></label>
                    <InputTextarea id="message" aria-describedby='message'
                                   placeholder={'Введите ваше сообщение'} {...register("message")}
                                   className={styles.area}/>
                </div>}

                <div className={styles.form}>
                    <div style={{display: 'flex', alignItems: 'center'}}>
                        <input
                            style={{width: 20, height: 20, accentColor: '#279400'}}
                            type="checkbox"
                            id="accept"
                            {...register("accept", {required: "Необходимо согласие"})}
                        />
                        <label htmlFor="accept" style={{marginLeft: 8, cursor: 'pointer'}}>
                            Я принимаю {link} <span onClick={(e) => op.current.toggle(e)}
                                                    className="pi pi-question-circle"
                                                    style={{marginLeft: 10, fontSize: '14px'}}></span>
                        </label>
                        <OverlayPanel ref={op} >
                            <div style={{fontSize: '11px', width: 300, padding: '10px'}}>
                                Нажимая кнопку Отправить, я даю согласие Частному торговому унитарному предприятию «ВараниСтройМаркет» (УНП: 591007296) на обработку моих персональных данных (имя, телефон, email) для связи по коммерческому запросу. Я осознаю, что мои данные могут передаваться и обрабатываться на территории Республики Беларусь, где физически размещён сервер оператора. Также я согласен(на) с обработкой моих данных с помощью сервисов веб-аналитики Google Analytics и Яндекс.Метрика, которые собирают обезличенную информацию о взаимодействии с сайтом и могут передавать данные за пределы России и Беларуси в соответствии с их политиками конфиденциальности. Обработка данных после заключения договора регулируется его условиями. Я ознакомлен(а) с Политикой конфиденциальности и даю согласие на трансграничную передачу моих персональных данных в соответствии с законодательством РФ и РБ. Я могу отозвать согласие, направив запрос на [info@parsingsite.ru].
                            </div>
                        </OverlayPanel>
                    </div>
                    <div style={{color: 'red'}}>{errors.accept?.message}</div>
                </div>
                <input type="submit" style={{display: 'none'}}/>
                <div className={styles.button}>
                    <ButtonComponent apperance={isSubmitting ? 'ghost' : 'secondary'} size={'large'} type={'submit'}><Htag tag={'link'}>Отправить
                        заявку</Htag></ButtonComponent>
                </div>

            </form>
        </div>
    );
};


