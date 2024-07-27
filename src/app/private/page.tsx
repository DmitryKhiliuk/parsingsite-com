import styles from './private.module.sass'
import {getCookie} from "cookies-next";
import {cookies} from 'next/headers';
import {PRIVATE, WP} from "@/const/routes";
import {Card} from "primereact/card";
import {Htag} from "@/components/Htag";
import Image from "next/image";
import React from "react";


async function getMe() {
    const token = getCookie('pstoken', { cookies })

    const url = `${WP}/users/me?context=edit`


    const response = await fetch(url, {
        cache: 'no-store',
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method: "GET"
    })

    return response.json()
}

const menuItems = [
    {name: 'Профиль', href: PRIVATE},
    {name: 'Финансы', href: PRIVATE},
    {name: 'Поддержка', href: PRIVATE},
]


const Private = async () => {
    const dataPage = await getMe()
    // @ts-ignore
    const img: string = Object.values(dataPage.mpp_avatar)[4]

    return (
        <div className={styles.container}>
            <Card title={<Htag tag={'h4'}>{'Настройки'}</Htag>} className={styles.card}>
                <ol className={styles.itemList}>
                    {menuItems.map((el) => {
                        return <li key={el.name}>
                            <Htag tag={'h7'}>{el.name}</Htag>
                        </li>
                    })}
                </ol>
            </Card>
            <Card className={styles.content}>
                    <div className={styles.info} style={{display: 'flex'}}>
                        <div className={styles.desc}>
                            <Htag tag={'h4'}>{`${dataPage.first_name} ${dataPage.last_name}`}</Htag>
                            <Htag tag={'link'}>{dataPage.roles[0]}</Htag>
                        </div>
                        <Card className={styles.photo}>
                            <Image
                                src={img ? img : '/photo/empty_ava.svg'}
                                fill={true}
                                alt="about"
                                className={styles.img}
                                quality={100}
                            />
                        </Card>
                    </div>
            </Card>
        </div>
    );
};

export default Private;