'use client'
import React from 'react';
import {deleteCookie} from "cookies-next";

import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {PRIVATE} from "@/const/routes";
import {useRouter} from "next/navigation";

export const Edit = () => {

    const router = useRouter()

    const onClickHandler = () => {
        deleteCookie("pstoken")
        router.push(PRIVATE)

    }

    return (
        <ButtonComponent
            type={'button'}
            callBack={onClickHandler}
            size={'small'}
            apperance={'primary'}><Htag tag={'link'}>Изменить</Htag></ButtonComponent>
    );
};
