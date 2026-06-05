'use client'
import {Htag} from "@/components/Htag";
import React, {useEffect, useRef} from "react";
import {Controller, SubmitHandler, useForm} from "react-hook-form";
import {PhoneInput} from "react-international-phone";
import {ButtonComponent} from "@/components/button";
import {Dropdown} from "primereact/dropdown";
import styles from './form.module.sass';
import useSWRMutation from "swr/mutation";
import {GF} from "@/const/routes";
import {Toast} from "primereact/toast";
import {OverlayPanel} from "primereact/overlaypanel";
import {WarningCookies} from "@/components/warningCookies";
import cn from "classnames";
import {sendToBitrix} from "@/utils/sendToBitrix";
import {getUtmSource} from "@/utils/utmSource";

type Inputs = {
    task: { name: string, code: string }
    phone: string,
    accept: boolean
    trafficSource: string
}


type PropsType = {
    tasks?: string[]
}

export const ServiceAiForm = ({tasks}: PropsType) => {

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
        // Проверяем успешность запроса и показываем соответствующее сообщение
        if (res.ok) {
            showSuccess()
        } else showError()
        return res
    }

    // Хук для отправки данных формы через SWR
    const {trigger} = useSWRMutation(`${GF}/call`, setData)

    // Инициализация react-hook-form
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

    // Обработчик отправки формы
    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const trafficSource = data.trafficSource || getUtmSource()
        try {
            await trigger({
                form_id: 2,
                form_data: {
                    "4.3": {
                        field_name: "Имя (Имя)",
                        field_value: data.task.name,
                        field_type: "name"
                    },
                    "6": {
                        field_name: "Телефон",
                        field_value: data.phone,
                        field_type: "phone"
                    },
                    "7": {
                        field_name: "Тег",
                        field_value: "страница ai",
                        field_type: "text"
                    },
                    "8.1": {
                        field_name: "Я согласен на обработку персональных данных",
                        field_value: `${data.accept}`,
                        field_type: "checkbox"
                    },
                    "9": {
                        field_name: "Источник перехода",
                        field_value: trafficSource,
                        field_type: "text"
                    }
                }
            } as any); // <--- добавлено приведение к any для обхода ошибки типов
            sendToBitrix(2, {...data, trafficSource}, 'AI страница')
            reset()
        } catch (e) {
            // Ошибка отправки формы
        }
    }

    // Ссылка на компонент с предупреждением об обработке данных
    const link = <WarningCookies text={'условия обработки персональных данных'}/>
    // Реф для управления фокусом или доступом к DOM-элементу
    const op = useRef<any>(null)

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="hidden" {...register('trafficSource')}/>
            <Toast ref={toast} position="bottom-center"/>
            <div className={styles.forms}>
                {tasks && <div className={styles.form}>
                    <Controller
                        name="task"
                        control={control}
                        rules={{required: "Это поле обязательно"}}
                        render={({field}) => (
                            <Dropdown
                                id="task"
                                value={field.value}
                                options={tasks?.map((el: string) => ({name: el, code: el}))}
                                onChange={e => field.onChange(e.value)}
                                optionLabel="name"
                                placeholder="Выберите задачу"
                                className={styles.input}
                            />
                        )}
                    />
                    <div style={{color: 'red'}}>{errors.task?.message}</div>
                </div>}
                <div className={cn(styles.form, !tasks && styles.flex)}>
                    <Controller
                        name="phone"
                        control={control}
                        rules={{
                            required: 'Phone number is required',
                            validate: value => value.length > 10 || 'Phone number is not valid',
                        }}
                        render={({field}) => (
                            <div className={styles.phoneInputContainer}>
                                <PhoneInput
                                    {...field}
                                    defaultCountry="ru"
                                    onChange={field.onChange}
                                    value={field.value}
                                    inputClassName={styles.phoneInput}
                                    countrySelectorStyleProps={{
                                        buttonClassName: styles.phoneCountryButton,
                                        dropdownStyleProps: {
                                            className: styles.phoneCountryDropdown
                                        }
                                    }}
                                />
                            </div>
                        )}
                    />
                    <div style={{color: 'red'}}>{errors.phone?.message}</div>
                </div>
                <div className={styles.button}>
                    <ButtonComponent apperance={isSubmitting ? 'ghost' : 'secondary'} size={'middle'} type={'submit'} fullWidth={true}>
                        <Htag tag={'link'}>Оставить заявку</Htag>
                    </ButtonComponent>
                </div>
            </div>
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

        </form>
    );
};
