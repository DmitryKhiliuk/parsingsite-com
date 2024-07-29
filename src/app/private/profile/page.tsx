import React from 'react';
import styles from './profile.module.sass';
import {getCookie} from "cookies-next";
import {cookies} from "next/headers";
import {AUTH, HOST, PRIVATE, PROFILE, WP} from "@/const/routes";
import {redirect} from "next/navigation";
import {ProfileContent} from "@/app/private/profile/_profileContent";
import {revalidatePath} from "next/cache";

async function getMe() {
    const token = getCookie('pstoken', { cookies })

    const url = `${WP}/users/me?context=edit`

    const response = await fetch(url, {
        cache: 'no-store',
        headers: {
            Authorization: `Bearer ${token}`,
        },
        method: "GET",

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
        method: "GET",

    })
    const wooData = await wooResp.json()
    if (wooResp.ok) {
        revalidatePath('/', "layout")
    }
    return [data, wooData]
}

const Profile = async () => {

    const dataPage = await getMe()
    console.log(dataPage)
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <ProfileContent data={dataPage[0]} wooData={dataPage[1]} />
            </div>
        </div>
    );
};

export default Profile;