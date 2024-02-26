import React, {ButtonHTMLAttributes, DetailedHTMLProps, ReactElement, ReactNode} from 'react';

import styles from './button.module.sass'
import cn from 'classnames'
import {Button} from "primereact/button";

export interface ButtonProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>{
    children: ReactNode;
    apperance: 'primary' | 'secondary' | 'ghost';
}

export const ButtonC = ({ apperance, children }: ButtonProps):ReactElement | null => {
    return (
       /* <button className={cn(styles.button, {
            [styles.primary]: apperance === 'primary',
            [styles.secondary]: apperance === 'secondary',
            [styles.ghost]: apperance === 'ghost',
        })}>{children}</button>*/
        <Button/>
    )
};