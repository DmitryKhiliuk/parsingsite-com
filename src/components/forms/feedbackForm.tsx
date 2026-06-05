'use client'
import React, {useEffect, useRef, useState} from 'react';
import {Controller, SubmitHandler, useForm} from "react-hook-form"
import {InputText} from "primereact/inputtext";
import modalStyles from './modalForm.module.sass'
import formStyles from './feedbackForm.module.sass'
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import useSWRMutation from 'swr/mutation'
import {GF} from "@/const/routes";
import {PhoneInput} from "react-international-phone";
import 'react-international-phone/style.css';
import {OverlayPanel} from "primereact/overlaypanel";
import {WarningCookies} from "@/components/warningCookies";
import {Rating} from "primereact/rating";
import {FeedbackErrorResult, FeedbackSuccessResult} from "@/components/forms/feedbackFormResult";
import {getUtmSource} from "@/utils/utmSource";
const CONSENT_LABEL = 'условия обработки персональных данных'
const CONSENT_DESCRIPTION =
    'Нажимая кнопку Отправить, я даю согласие Частному торговому унитарному предприятию «ВараниСтройМаркет» (УНП: 591007296) на обработку моих персональных данных (имя, телефон, email) для связи по коммерческому запросу. Я осознаю, что мои данные могут передаваться и обрабатываться на территории Республики Беларусь, где физически размещён сервер оператора. Также я согласен(на) с обработкой моих данных с помощью сервисов веб-аналитики Google Analytics и Яндекс.Метрика, которые собирают обезличенную информацию о взаимодействии с сайтом и могут передавать данные за пределы России и Беларуси в соответствии с их политиками конфиденциальности. Обработка данных после заключения договора регулируется его условиями. Я ознакомлен(а) с Политикой конфиденциальности и даю согласие на трансграничную передачу моих персональных данных в соответствии с законодательством РФ и РБ. Я могу отозвать согласие, направив запрос на [info@parsingsite.ru].'

type Inputs = {
    name: string
    phone: string
    rating: number
    accept: boolean
    trafficSource: string
}

type SubmitStatus = 'form' | 'success' | 'error'

interface FeedbackFormProps {
    callBack: (value: boolean) => void
}

export const FeedbackForm = ({callBack}: FeedbackFormProps) => {
    const [status, setStatus] = useState<SubmitStatus>('form')

    async function setData(url: string, {arg}: { arg: Record<string, unknown> }) {
        const res = await fetch(url, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(arg)
        })
        return {ok: res.ok}
    }

    const {trigger} = useSWRMutation(`${GF}/feedback`, setData)

    const {
        register,
        handleSubmit,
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

    const handleClose = () => {
        setStatus('form')
        reset()
        callBack(false)
    }

    const handleRetry = () => {
        setStatus('form')
    }

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const trafficSource = data.trafficSource || getUtmSource()
        const formData: Record<string, unknown> = {
            "1": {
                field_name: "Имя",
                field_value: data.name,
                field_type: "text"
            },
            "5": {
                field_name: "Телефон",
                field_value: data.phone,
                field_type: "phone"
            },
            "6": {
                field_name: "Оценка",
                field_value: String(data.rating),
                field_type: "number"
            },
            "8.1": {
                field_name: "Согласие (Согласие)",
                field_value: String(data.accept),
                field_type: "consent"
            },
            "8.2": {
                field_name: "Согласие (Текст)",
                field_value: CONSENT_LABEL,
                field_type: "consent"
            },
            "8.3": {
                field_name: "Согласие (Описание)",
                field_value: CONSENT_DESCRIPTION,
                field_type: "consent"
            },
            "9": {
                field_name: "Источник перехода",
                field_value: trafficSource,
                field_type: "text"
            }
        }

        try {
            const result = await trigger({form_id: 4, form_data: formData})
            if (result?.ok) {
                reset()
                setStatus('success')
            } else {
                setStatus('error')
            }
        } catch {
            setStatus('error')
        }
    }

    const link = <WarningCookies text={CONSENT_LABEL}/>
    const op = useRef<OverlayPanel>(null)

    if (status === 'success') {
        return <FeedbackSuccessResult onClose={handleClose}/>
    }

    if (status === 'error') {
        return <FeedbackErrorResult onClose={handleClose} onRetry={handleRetry}/>
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={modalStyles.forms}>
            <input type="hidden" {...register('trafficSource')}/>
            <div className={formStyles.ratingBlock}>
                <p className={formStyles.ratingLabel}>Ваша оценка</p>
                <Controller
                    name="rating"
                    control={control}
                    rules={{
                        required: "Это поле обязательно",
                        min: {value: 1, message: "Поставьте оценку"}
                    }}
                    render={({field}) => (
                        <Rating
                            id="feedback-rating"
                            value={field.value}
                            onChange={(e) => field.onChange(e.value)}
                            cancel={false}
                        />
                    )}
                />
                {errors.rating?.message && (
                    <div className={formStyles.ratingError}>{errors.rating.message}</div>
                )}
            </div>
            <div className={modalStyles.form}>
                <label htmlFor="feedback-name"><p>Имя*</p></label>
                <InputText
                    id="feedback-name"
                    placeholder="Введите имя"
                    {...register("name", {required: "Это поле обязательно"})}
                    className={modalStyles.input}
                />
                <div style={{color: 'red'}}>{errors.name?.message}</div>
            </div>
            <div className={modalStyles.form}>
                <label htmlFor="feedback-phone"><p>Телефон*</p></label>
                <Controller
                    name="phone"
                    control={control}
                    rules={{
                        required: 'Это поле обязательно',
                        validate: value => value.length > 10 || 'Некорректный номер телефона',
                    }}
                    render={({field}) => (
                        <PhoneInput
                            {...field}
                            defaultCountry="ru"
                            onChange={field.onChange}
                            value={field.value}
                            placeholder="Введите номер телефона"
                        />
                    )}
                />
                <div style={{color: 'red'}}>{errors.phone?.message}</div>
            </div>
            <div className={modalStyles.form}>
                <div style={{display: 'flex', alignItems: 'center'}}>
                    <input
                        style={{width: 20, height: 20, accentColor: '#279400'}}
                        type="checkbox"
                        id="feedback-accept"
                        {...register("accept", {required: "Необходимо согласие"})}
                    />
                    <label htmlFor="feedback-accept" style={{marginLeft: 8, cursor: 'pointer'}}>
                        Я принимаю {link}{' '}
                        <span
                            onClick={(e) => op.current?.toggle(e)}
                            className="pi pi-question-circle"
                            style={{marginLeft: 10, fontSize: '14px', cursor: 'pointer'}}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && op.current?.toggle(e as unknown as React.MouseEvent)}
                        />
                    </label>
                    <OverlayPanel ref={op}>
                        <div style={{fontSize: '11px', width: 300, padding: '10px'}}>
                            {CONSENT_DESCRIPTION}
                        </div>
                    </OverlayPanel>
                </div>
                <div style={{color: 'red'}}>{errors.accept?.message}</div>
            </div>
            <input type="submit" style={{display: 'none'}}/>
            <div className={modalStyles.button}>
                <ButtonComponent apperance={isSubmitting ? 'ghost' : 'primary'} size="large" type="submit">
                    <Htag tag="link">Отправить</Htag>
                </ButtonComponent>
            </div>
        </form>
    )
}
