'use client'
import {Htag} from "@/components/Htag";
import React from "react";
import {Controller, SubmitHandler, useForm} from "react-hook-form";
import {PhoneInput} from "react-international-phone";
import {ButtonComponent} from "@/components/button";
import {Dropdown} from "primereact/dropdown";
import styles from './form.module.sass';

type Inputs = {
    task: string
    phone: string
}

const selectData = [
    {name: 'Разработка чат-ботов и голосовых помощников', code: 'Разработка чат-ботов и голосовых помощников'},
    {name: 'Анализ и автоматизация бизнес-процессов', code: 'Анализ и автоматизация бизнес-процессов'},
    {name: 'Внедрение систем компьютерного зрения', code: 'Внедрение систем компьютерного зрения'},
    {name: 'Обработка и анализ больших данных (Big Data + ML)', code: 'IОбработка и анализ больших данных (Big Data + ML)ST'},
    {name: 'Персонализация предложений и рекомендаций', code: 'Персонализация предложений и рекомендаций'},
    {name: 'Предиктивная аналитика', code: 'Предиктивная аналитика'},
    {name: 'Внедрение систем обработки естественного языка (NLP)', code: 'Внедрение систем обработки естественного языка (NLP)'},
    {name: 'Генерация контента с помощью ИИ', code: 'Генерация контента с помощью ИИ'},
    {name: 'Интеграция готовых ИИ-сервисов', code: 'Интеграция готовых ИИ-сервисов'},
];

export const ServiceAiForm = () => {
    const {
        register,
        handleSubmit,
        watch,
        formState: {errors},
        control
    } = useForm<Inputs>();

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        try {
            // Ваша логика отправки формы
        } catch (e) {
            console.error("Error submitting form:", e);
        }
    }

    return (
        <div className={styles.forms}>
            <div className={styles.form}>
                <Controller
                    name="task"
                    control={control}
                    rules={{ required: "Это поле обязательно" }}
                    render={({ field }) => (
                        <Dropdown
                            id="task"
                            value={field.value}
                            options={selectData}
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
        </div>
    );
};
