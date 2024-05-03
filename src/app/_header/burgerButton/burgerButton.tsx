import React, {useState} from 'react';
import styles from './burgerButton.module.sass'
import cn from "classnames";

interface BurgerButtonPropsType {
    visible: boolean
    callBack: (value:boolean) => void
}

export const BurgerButton = ({visible, callBack}: BurgerButtonPropsType) => {



    const onClickHandler = () => {
        callBack(!visible)
    }

    return (
        <button type='button' onClick={onClickHandler} className={cn(styles.button, visible && styles.open)}>
            <span> </span>
            <span> </span>
            <span> </span>
        </button>
    );
};

