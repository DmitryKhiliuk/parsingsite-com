import React, {useRef} from 'react';
import styles from "@/components/forms/modalForm.module.sass";
import {InputText} from "primereact/inputtext";
import {SubmitHandler, useForm} from "react-hook-form";
import {ButtonComponent} from "@/components/button";
import {Htag} from "@/components/Htag";
import {getCookie} from "cookies-next";
import {Toast} from "primereact/toast";
import useSWRMutation from "swr/mutation";
import {GF, HOST, PRIVATE, WP} from "@/const/routes";
import {router} from "next/client";
import {useRouter} from "next/navigation";

interface EditFormPropsType {
    data: any;
    wooData: any;
    callBack: (value: boolean) => void
}

type Inputs = {
    first_name: string
}


export const EditForm = ({data, wooData, callBack}:EditFormPropsType) => {

    const token = getCookie('pstoken');
    const toast = useRef<Toast>(null);
    const router = useRouter()

    const showSuccess = () => {
        toast.current?.show({severity:'success', summary: 'Success', detail:'Изменения сохранены', life: 3000});
    }

    const showError = () => {
        toast.current?.show({severity:'error', summary: 'Error', detail:'Произошла ошибка', life: 3000});
    }

    async function changeData(url, { arg }: { arg: any}) {
        const res = await fetch(url, {
            method: 'POST',
            body: JSON.stringify(arg),
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        })
        if (res.ok) {
            showSuccess()
            setTimeout(() => callBack(false), 2000)
            location.reload()
        }
        else showError()
        return res
    }

    const { trigger } = useSWRMutation(`${WP}/users/${data.id}?context=edit`, changeData)
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<Inputs>()

    const onSubmit: SubmitHandler<Inputs> = async (data) => {
        try {
            const result = await trigger(data)

        } catch (e) {
        }
        console.log(data)
    }

    return (
        <>
            <Toast ref={toast} position="bottom-center"/>
            <form onSubmit={handleSubmit(onSubmit)} className={styles.forms}>
                <div className={styles.form}>
                    <label htmlFor="first_name"><p>Имя</p></label>
                    <InputText id="first_name" aria-describedby="username-help"
                               placeholder={'Введите имя'} defaultValue={data.first_name} {...register("first_name")}
                               className={styles.input}/>
                </div>
                <div className={styles.button}>
                    <ButtonComponent apperance={'secondary'} size={'small'} type={'submit'}><Htag tag={'link'}>Сохранить</Htag></ButtonComponent>
                </div>
            </form>
        </>

    );
};

