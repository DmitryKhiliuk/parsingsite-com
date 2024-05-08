import * as React from 'react';
import style from './logo.module.sass'
import Image from "next/image";
import classNames from "classnames";

interface LogoType {
    size: 'small' | 'large'
}

export const Logo = ({size}: LogoType) => {
    return (
        <div className={classNames(style.logo, size=='large' ? style.logo : style.smLogo)}>
            <Image
                src="/logo.svg"
                fill={true}
                alt="logo"
                priority={true}
            />
        </div>
    );
};

