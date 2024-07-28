'use client'
import React from 'react';
import styles from './profileContent.module.sass'
import {Htag} from "@/components/Htag";
import {Card} from "primereact/card";
import Image from "next/image";
import {Exit} from "@/app/private/profile/_exit";
import {Edit} from "@/app/private/profile/_edit";
import dayjs from "dayjs";

interface ProfileContentPropsType {
    data: any;
    wooData: any;
}


export const ProfileContent = ({data, wooData}:ProfileContentPropsType) => {

    // @ts-ignore
    const img: string = Object.values(data.mpp_avatar)[4]

    const mainDataProfile = [
        {title: 'Дата регистрации:', value: dayjs(data.registered_date).format('YYYY-MM-DD HH:mm')},
        {title: 'Пользователь:', value: data.roles[0]},
        {title: 'Username:', value: data.username},
        {title: 'Email:', value: data.email},
    ]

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

    return (
        <div>
            <div className={styles.info} style={{display: 'flex'}}>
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
                    <Edit/>
                </div>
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
                </div>

            </div>
            <div className={styles.profileData}>
                <div className={styles.title}>
                    <Htag tag={'h6'}>Данные пользователя</Htag>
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

        </div>
    );
};

