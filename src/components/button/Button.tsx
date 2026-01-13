'use client'
import React, {ButtonHTMLAttributes, DetailedHTMLProps, ReactElement, ReactNode} from 'react';

import styles from './button.module.css'
import cn from 'classnames'

export interface ButtonProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>{
    children: ReactNode;
    apperance: 'primary' | 'secondary' | 'ghost';
    callBack?: (flag: boolean) => void
    flag?: boolean
    mobileWidth?: boolean
    type: "submit" | "reset" | "button" | undefined
    size: string
    fullWidth?: boolean // добавлен новый параметр
}

export const ButtonComponent = ({ apperance, children, callBack, flag, type, size, fullWidth = false, mobileWidth }: ButtonProps):ReactElement | null => {

    const onClickHandler = () => {
        callBack&&callBack!(!flag)
    }

    return (
        <div>
            <button type={type} className={cn(styles.button, {
                [styles.primary]: apperance === 'primary',
                [styles.secondary]: apperance === 'secondary',
                [styles.ghost]: apperance === 'ghost',
                [styles.small]: size === 'small',
                [styles.middle]: size === 'middle',
                [styles.fullWidth]: fullWidth, // добавляем класс для растяжения
                [styles.mobileWidth]: mobileWidth // добавляем класс для мобильной ширины
            })} onClick={onClickHandler}>
                <span className={styles.textContainer}>
                        <span className={styles.text}>{children}</span>
                    </span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
                <span className={styles.item}></span>
            </button>
        </div>

    )
};