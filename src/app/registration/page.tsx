'use client'
import {Htag} from "@/components/Htag";
import {InputText} from "primereact/inputtext";
import {ButtonComponent} from "@/components/button";
import React, {useEffect, useRef, useState} from "react";
import useSWRMutation from "swr/mutation";
import {AUTH, PRIVATE, PROFILE, REG, REGISTRATION, TOKEN} from "@/const/routes";
import {SubmitHandler, useForm} from "react-hook-form";
import {Toast} from "primereact/toast";
import {getCookie, setCookie} from "cookies-next";
import styles from '../auth/auth.module.sass'
import {ProgressSpinner} from "primereact/progressspinner";
import {useRouter} from "next/navigation";
import Link from "next/link";


type Inputs = {
    username: string
    password: string
}



const Auth = () => {

    const toast = useRef<Toast>(null);
    const router = useRouter()

    const showSuccess = () => {
        toast.current?.show({severity:'success', summary: 'Success', detail:'Авторизация прошла успешно', life: 3000});
    }

    const showError = (message: string) => {
        const htmlText = <div dangerouslySetInnerHTML={{ __html: message }}/>
        toast.current?.show({severity:'error', summary: 'Error', detail:htmlText, life: 8000});
    }
    const token = getCookie('pstoken');
    const [loading, setLoading] = useState(false)
    /*-------------------------------------------------------------------------------------------------------*/
    async function isValidate(url) {
        const res = await fetch(url, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        })
        const data = await res.json()
        if(data.data.status === 200) {
            router.push(PROFILE)
        }
        return data
    }
    const triggerHook = useSWRMutation(`${TOKEN}/validate`, isValidate)

    useEffect(() => {
        triggerHook.trigger()
    },[triggerHook])

    async function isAuth(url, { arg }: { arg: any}) {
        setLoading(true)
        const res = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(arg),
            headers: {
                //Authorization: `Bearer ${arg}`
               "Content-Type": "application/json"
            }
        })
        const data = await res.json()
        if (res.ok) {

            setLoading(false)
            showSuccess()
            router.push(PRIVATE)
        }
        else {
            setLoading(false)
            showError(data.message)
        }
        setCookie('pstoken', data.token)
        return data
    }

    const triggerAuth = useSWRMutation(TOKEN, isAuth)


    /*-------------------------------------------------------------------------------------------------------*/
    async function isReg(url, { arg }: { arg: any}) {
        setLoading(true)
        const res = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(arg),
            headers: {
                //'Authorization': `Bearer ${'qEiBiEitSVqfZzugjYJhobLcUYXDfrPO'}`,
                //'X-API-Key': 'qEiBiEitSVqfZzugjYJhobLcUYXDfrPO',
                "Content-Type": "application/x-www-form-urlencoded"
            },
        })
        const data = await res.json()
        console.log(data)
        if (res.ok) {
            setLoading(false)
            showSuccess()
            //router.push(PRIVATE)
            triggerAuth.trigger(arg)
        }
        else {
            setLoading(false)
            showError(data.error_description)
        }
        //setCookie('pstoken', data.jwt_token)
        return data
    }

    const { trigger } = useSWRMutation(REG, isReg)

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<Inputs>()

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        const dataKey = {...data, apikey: 'qEiBiEitSVqfZzugjYJhobLcUYXDfrPO'}
        try {
            const result = await trigger(dataKey)
        } catch (e) {
            console.log(e)
        }
    }

    return (
        <div className={styles.main}>
            <Toast ref={toast} position="bottom-center"/>
            <div className={styles.content}>
                    <Htag tag={'h6'}>Регистрация</Htag>
                <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
                    <div className={styles.form}>
                        <label htmlFor="username"><Htag tag={'breadcrumbs'}>Имя</Htag></label>
                        <InputText id="username" aria-describedby="username-help"
                                   placeholder={'Введите имя'} {...register("username")}
                                   className={styles.input}/>
                    </div>
                    <div className={styles.form}>
                        <label htmlFor="password"><Htag tag={'breadcrumbs'}>Пароль</Htag></label>
                        <InputText id="password" aria-describedby="password-help" type={'password'}
                                   placeholder={'Введите пароль'} {...register("password")}
                                   className={styles.input}/>
                    </div>

                    <input type="submit" style={{display: 'none'}}/>
                     {loading ? <div><ProgressSpinner style={{width: '50px', height: '50px'}} strokeWidth="8"
                                                             fill="var(--surface-ground)" animationDuration=".5s"/>
                                </div> : <div className={styles.buttons}>
                        <div className={styles.button}>

                                <ButtonComponent apperance={'secondary'} size={'small'} type={'submit'}><Htag
                                    tag={'link'}>Зарегистрироваться</Htag></ButtonComponent>
                        </div>
                        <div className={styles.regButton}>
                            <Link href={AUTH}>
                                <ButtonComponent apperance={'secondary'} size={'small'} type={'submit'}><Htag
                                    tag={'link'}>Войти</Htag></ButtonComponent>
                            </Link>
                        </div>
                    </div>}
                </form>
            </div>
        </div>
    );
};

export default Auth