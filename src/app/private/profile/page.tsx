import React from 'react';
import styles from './profile.module.sass';
import {Card} from "primereact/card";
import {Htag} from "@/components/Htag";
import Image from "next/image";
import {getCookie} from "cookies-next";
import {cookies} from "next/headers";
import {AUTH, HOST, WP} from "@/const/routes";
import {redirect} from "next/navigation";
import {ProfileContent} from "@/app/private/profile/_profileContent";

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

    if (!response.ok) {
        redirect(AUTH)
    }
    const data = await response.json()

    const urlWoo = `${HOST}/customers/${data.id}`
    const wooResp = await fetch(urlWoo, {
        cache: 'no-store',
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method: "GET"
    })

    const wooData = await wooResp.json()

    return [data, wooData]
}

const Profile = async () => {

    const dataPage = await getMe()

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <ProfileContent data={dataPage[0]} wooData={dataPage[1]} />
            </div>
        </div>
    );
};

export default Profile;