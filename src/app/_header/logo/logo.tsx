import * as React from 'react';
import style from './logo.module.sass'
import Image from "next/image";

export const Logo = () => {
    return (
        <div className={style.logo}>
            <Image
                src="/logo.svg"
                width={82}
                height={82}
                alt="logo"
            />
        </div>
    );
};

