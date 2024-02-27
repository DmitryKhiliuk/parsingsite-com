import React, {ButtonHTMLAttributes, DetailedHTMLProps, ReactElement, ReactNode} from 'react';

import styles from './button.module.css'
import cn from 'classnames'

export interface ButtonProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>{
    children: ReactNode;
    apperance: 'primary' | 'secondary' | 'ghost';
}

export const ButtonComponent = ({ apperance, children }: ButtonProps):ReactElement | null => {


    return (
        <div>
            <button className={cn(styles.button, {
                [styles.primary]: apperance === 'primary',
                [styles.secondary]: apperance === 'secondary',
                [styles.ghost]: apperance === 'ghost',
            })}>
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