'use client'
import React, {useEffect, useRef} from 'react';
import {Controller, SubmitHandler, useForm} from "react-hook-form"
import {InputText} from "primereact/inputtext";
import styles from './modalForm.module.sass'
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import useSWRMutation from 'swr/mutation'
import {Toast} from "primereact/toast";
import {GF} from "@/const/routes";
import {PhoneInput} from "react-international-phone";
import 'react-international-phone/style.css';
import {OverlayPanel} from "primereact/overlaypanel";
import {WarningCookies} from "@/components/warningCookies";
import {sendToBitrix} from "../../utils/sendToBitrix";
import {getUtmSource} from "@/utils/utmSource";

type Inputs = {
    name: string
    phone: string
    accept: boolean
    trafficSource: string
}

interface ModalFormPropsType {
    callBack: (value: boolean) => void
    page?: string
}


export const ModalForm = ({callBack, page}: ModalFormPropsType) => {

    const toast = useRef<Toast>(null);


    const showSuccess = () => {
        toast.current?.show({severity: 'success', summary: 'Success', detail: 'Заявка отправлена', life: 3000});
    }

    const showError = () => {
        toast.current?.show({severity: 'error', summary: 'Error', detail: 'Произошла ошибка', life: 3000});
    }

    async function setData(url, {arg}: { arg: any }) {
        const res = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(arg)
        })
        if (res.ok) {
            showSuccess()
            setTimeout(() => callBack(false), 2000)
        } else showError()
        return res
    }

    const {trigger} = useSWRMutation(`${GF}/call`, setData)

    const {
        register,
        handleSubmit,
        watch,
        formState: {errors, isSubmitting},
        control,
        reset,
        setValue
    } = useForm<Inputs>({
        defaultValues: {trafficSource: ''}
    })

    useEffect(() => {
        setValue('trafficSource', getUtmSource())
    }, [setValue])
    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const trafficSource = data.trafficSource || getUtmSource()
        try {
            const result = await trigger({
                "form_id": 2, "form_data": {
                    "4.3": {
                        "field_name": "Имя (Имя)",
                        "field_value": `${data.name}`,
                        "field_type": "name"
                    },
                    "6": {
                        "field_name": "Телефон",
                        "field_value": `${data.phone}`,
                        "field_type": "phone"
                    },
                    "7": {
                        "field_name": "Тег",
                        "field_value": `${page}`,
                        "field_type": "text"
                    },
                    "8.1": {
                        "field_name": "Я согласен на обработку персональных данных",
                        "field_value": `${data.accept}`,
                        "field_type": "checkbox"
                    },
                    "9": {
                        "field_name": "Источник перехода",
                        "field_value": trafficSource,
                        "field_type": "text"
                    }
                }
            }, /* options */)
            sendToBitrix(2, {...data, trafficSource}, page || 'Без тега')
            reset()
        } catch (e) {
        }
    }

    const link = <WarningCookies text={'условия обработки персональных данных'}/>
    const op = useRef<any>(null)

    return (

        <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
            <input type="hidden" {...register('trafficSource')}/>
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
                    render={({field}) => (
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
                    <OverlayPanel ref={op}>
                        <div style={{fontSize: '11px', width: 300, padding: '10px'}}>
                            Нажимая кнопку Отправить, я даю согласие Частному торговому унитарному предприятию
                            «ВараниСтройМаркет» (УНП: 591007296) на обработку моих персональных данных (имя, телефон,
                            email) для связи по коммерческому запросу. Я осознаю, что мои данные могут передаваться и
                            обрабатываться на территории Республики Беларусь, где физически размещён сервер оператора.
                            Также я согласен(на) с обработкой моих данных с помощью сервисов веб-аналитики Google
                            Analytics и Яндекс.Метрика, которые собирают обезличенную информацию о взаимодействии с
                            сайтом и могут передавать данные за пределы России и Беларуси в соответствии с их политиками
                            конфиденциальности. Обработка данных после заключения договора регулируется его условиями. Я
                            ознакомлен(а) с Политикой конфиденциальности и даю согласие на трансграничную передачу моих
                            персональных данных в соответствии с законодательством РФ и РБ. Я могу отозвать согласие,
                            направив запрос на [info@parsingsite.ru].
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
    )
}
