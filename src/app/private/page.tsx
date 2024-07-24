import styles from './private.module.sass'
import {getCookie} from "cookies-next";
import { cookies } from 'next/headers';
import {CONTACTS, MAIN, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";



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


const Private = async () => {
    const dataPage = await getMe()
    console.log(dataPage)
    return (
        <div className={styles.container}>
            {dataPage ? dataPage.name : 'empty'}
        </div>
    );
};

export default Private;