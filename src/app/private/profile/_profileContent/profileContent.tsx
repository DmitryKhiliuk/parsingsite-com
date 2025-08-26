'use client'
import React, {useRef, useState} from 'react';
import styles from './profileContent.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {Exit} from "@/app/private/profile/_exit";
import {Edit} from "@/app/private/profile/_edit";
import dayjs from "dayjs";
import useSWRMutation from "swr/mutation";
import {WP} from "@/const/routes";
import {getCookie} from "cookies-next";
import {Toast} from "primereact/toast";
import {ButtonComponent} from "@/components/button";
import {ModalBooking} from "@/app/_header/modalBooking";

interface ProfileContentPropsType {
    data: any;
    wooData: any;
}


export const ProfileContent = ({data, wooData}:ProfileContentPropsType) => {

    // @ts-ignore
    const img: string = Object.values(data.mpp_avatar)[4]
    const toast = useRef<Toast>(null);
    const changeRef = useRef<HTMLInputElement>(null);

    //const [menu, setMenu] = useState(false)

    // Формируем массив с основными данными профиля для отображения
    const mainDataProfile = [
        {title: 'Дата регистрации:', value: dayjs(data.registered_date).format('YYYY-MM-DD HH:mm')},
        /*{title: 'Пользователь:', value: data.roles[0]},*/
        {title: 'Логин:', value: data.username},
        {title: 'Email:', value: data.email},
    ]

    // Формируем массив с дополнительными данными профиля для отображения
    const otherDataProfile = [
        {title: 'Имя:', value: wooData.billing.first_name},
        {title: 'Фамилия:', value: wooData.billing.last_name},
        {title: 'Компания:', value: wooData.billing.company},
        {title: 'Адрес:', value: wooData.billing.address_1},
        {title: 'Дополнения к адресу:', value: wooData.billing.address_2},
        {title: 'Город:', value: wooData.billing.city},
        {title: 'Почтовый индекс:', value: wooData.billing.postcode},
        {title: 'Страна/регион:', value: wooData.billing.country},
        {title: 'Область / район:', value: wooData.billing.state},
        {title: 'Телефон:', value: wooData.billing.phone},
        {title: 'Email:', value: wooData.billing.email},
    ]
    // Функция для показа уведомления об успешном сохранении изменений
    const showSuccess = () => {
        toast.current?.show({severity:'success', summary: 'Success', detail:'Изменения сохранены', life: 3000});
    }

    // Функция для показа уведомления об ошибке
    const showError = () => {
        toast.current?.show({severity:'error', summary: 'Error', detail:'Произошла ошибка', life: 3000});
    }
    // Получаем токен пользователя из cookie
    const token = getCookie('pstoken');

    // Функция для смены фото профиля пользователя
    async function changePhoto(url, { arg }: { arg: any}) {
        // Отправляем файл на сервер для загрузки
        const res = await fetch(url, {
            method: 'POST',
            body: arg,
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        // Получаем ответ с id медиафайла
        const mediaResponse = await res.json()
        // Отправляем запрос на смену фото профиля с новым media_id
        const response = await fetch(`http://wp.parsingsite.ru/wp-json/mpp/v2/profile-image/change?user_id=${data.id}&media_id=${mediaResponse.id}`, {
            method: 'POST',
            body: arg,
            headers: {
                Authorization: `Bearer ${token}`,
            }
        })
        // Если загрузка успешна, показываем уведомление и обновляем страницу
        if (res.ok) {
            showSuccess()
            location.reload()
        }
        // В случае ошибки показываем уведомление об ошибке
        else showError()
        return res
    }

    const { trigger } = useSWRMutation('http://wp.parsingsite.ru/wp-json/wp/v2/media', changePhoto)

    const onChangePhotoHandler = async () => {
        changeRef.current?.click()


    }

    const onChangeHandler = async (event) => {

        try {
            const data = await event.target.files[0]
            const formData = new FormData()
            formData.append('file', data)
            const result = await trigger(formData)
        } catch (e) {}
    }


    /*const onMenuHandler = (value: boolean) => {
        setMenu(value)
    }*/

    return (
        <div>
            <Toast ref={toast} position="bottom-center"/>
            <div className={styles.info} style={{display: 'flex'}}>
                <div className={styles.photoBlock}>
                    <div className={styles.photo}>
                        <Image
                            src={img ? img : '/photo/empty_ava.svg'}
                            fill={true}
                            alt="about"
                            className={styles.img}
                            quality={100}
                        />

                    </div>
                    <div className={styles.photoButtons}>
                        <div className={styles.photoButton} onClick={onChangePhotoHandler}>

                            <i className="pi pi-user-edit" style={{color: '#279400', fontSize: '2rem'}}></i>
                        </div>
                        {/* <div className={styles.photoButton}>
                            <i className="pi pi-trash" style={{color: '#5A7480', fontSize: '2rem'}}></i>
                        </div>*/}
                        <input ref={changeRef} type="file" onChange={onChangeHandler}
                            /*accept={'.jpg,.png,.gif,.jpeg,.svg'}*/ style={{display: 'none'}} />
                    </div>
                </div>
                <div className={styles.desc}>
                    <Htag tag={'h4'}>{`${data.first_name} ${data.last_name}`}</Htag>

                    {mainDataProfile.map((el) => {
                        return <div key={el.title} className={styles.date}>
                            <Htag tag={'link'}>{el.title}</Htag>
                            <span>{el.value}</span>
                        </div>
                    })}
                </div>
                <div className={styles.buttons}>
                    <Exit/>
                    <Edit data={data} wooData={wooData} type={'topFormProfile'}/>
                    {/*<div className={styles.menuButton}>
                        <ButtonComponent
                            type={'button'}
                            callBack={onMenuHandler}
                            size={'small'}
                            apperance={'primary'}><Htag tag={'link'}>Меню</Htag>
                        </ButtonComponent>
                    </div>*/}
                </div>


            </div>
            <div className={styles.profileData}>
                <div className={styles.topSection}>
                    <div className={styles.title}>
                        <Htag tag={'h6'}>Данные пользователя</Htag>
                    </div>
                    <div className={styles.buttons}>
                        <Edit data={data} wooData={wooData} type={'secondFormProfile'}/>
                    </div>
                </div>
                <div className={styles.profileDataList}>
                    {otherDataProfile.map((el) => {
                        return <div key={el.title} className={styles.profileDataItem}>
                            <div className={styles.profileDataItemTitle}>
                                <Htag tag={'link'}>{el.title}</Htag>
                            </div>
                            <span>{el.value}</span>
                        </div>
                    })}
                </div>

            </div>
            {/*<ModalBooking visible={menu} callBack={onMenuHandler} type={'menu'}/>*/}
        </div>
    );
};
