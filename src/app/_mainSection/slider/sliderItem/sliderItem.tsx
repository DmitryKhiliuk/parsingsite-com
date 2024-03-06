import React from 'react';
import cn from "classnames";
import {Htag} from "@/components/Htag";
import styles from './sliderItem.module.sass'
import {sliderItems} from "@/const/sliderItems";

interface SliderItemPropsType {
    count: number
    slide: number
}

export const SliderItem = ({count, slide}: SliderItemPropsType) => {
    return (
        <div className={styles.item}>
            <div className={cn(styles.title, 'animate__animated animate__fadeInUp')}>
                <Htag tag={'h5'}>
                    {sliderItems[slide].title}
                </Htag>
            </div>
            <div className={cn(styles.block, (count === 0 || count === 4) && styles.blockDark)}>
                <div className={cn(styles.content, 'animate__animated animate__fadeInUp')}>
                    <p>{sliderItems[slide].desc}</p>
                </div>
                <div className={cn(styles.block, (count === 0 || count === 4) && styles.blockDark)}></div>
            </div>
        </div>
    );
};

