'use client'
import {Htag} from "@/components/Htag";
import React, {useRef} from "react";
import {Controller, SubmitHandler, useForm} from "react-hook-form";
import {PhoneInput} from "react-international-phone";
import {ButtonComponent} from "@/components/button";
import {Dropdown} from "primereact/dropdown";
import styles from './form.module.sass';
import useSWRMutation from "swr/mutation";
import {GF} from "@/const/routes";
import {Toast} from "primereact/toast";

type Inputs = {
    task: {name: string, code: string }
    phone: string
}

const selectData = [
    {name: 'Разработка чат-ботов и голосовых помощников', code: 'Разработка чат-ботов и голосовых помощников'},
    {name: 'Анализ и автоматизация бизнес-процессов', code: 'Анализ и автоматизация бизнес-процессов'},
    {name: 'Внедрение систем компьютерного зрения', code: 'Внедрение систем компьютерного зрения'},
    {
        name: 'Обработка и анализ больших данных (Big Data + ML)',
        code: 'IОбработка и анализ больших данных (Big Data + ML)ST'
    },
    {name: 'Персонализация предложений и рекомендаций', code: 'Персонализация предложений и рекомендаций'},
    {name: 'Предиктивная аналитика', code: 'Предиктивная аналитика'},
    {
        name: 'Внедрение систем обработки естественного языка (NLP)',
        code: 'Внедрение систем обработки естественного языка (NLP)'
    },
    {name: 'Генерация контента с помощью ИИ', code: 'Генерация контента с помощью ИИ'},
    {name: 'Интеграция готовых ИИ-сервисов', code: 'Интеграция готовых ИИ-сервисов'},
];

type PropsType = {
    tasks: string[]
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
        if (res.ok) {
            showSuccess()
        } else showError()
        return res
    }

    const {trigger} = useSWRMutation(`${GF}/call`, setData)

    const {
        register,
        handleSubmit,
        watch,
        formState: {errors},
        control
    } = useForm<Inputs>()
    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        console.log(data)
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
                        field_type: "телефон"
                    },
                    "7": {
                        field_name: "Тег",
                        field_value: "страница ai",
                        field_type: "text"
                    }
                }
            } as any); // <--- добавлено приведение к any для обхода ошибки типов
        } catch (e) {
        }
    }

    return (
        <form className={styles.forms} onSubmit={handleSubmit(onSubmit)}>
            <Toast ref={toast} position="bottom-center"/>
            <div className={styles.form}>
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
            </div>
            <div className={styles.form}>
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
                <ButtonComponent apperance={'secondary'} size={'small'} type={'submit'} fullWidth={true}>
                    <Htag tag={'link'}>Оставить заявку</Htag>
                </ButtonComponent>
            </div>
        </form>
    );
};
