import React from 'react';
import cn from "classnames";
import {Htag} from "@/components/Htag";
import styles from './sliderItem.module.sass'
import {sliderItems} from "@/data/sliderItems";

interface SliderItemPropsType {
    count: number
    slide: number
    data: {
        title: string
        desc: string
    }
}

export const SliderItem = ({count, slide, data}: SliderItemPropsType) => {
    return (
        <div className={styles.item}>
            <div className={cn(styles.title, 'animate__animated animate__fadeInUp')}>
                <Htag tag={'h2cards'}>
                    {data.title}
                </Htag>
            </div>
            <div className={cn(styles.block, (count === 0 || count === 4) && styles.blockDark)}>
                <div className={cn(styles.content, 'animate__animated animate__fadeInUp')}>
                    <p>{data.desc}</p>
                </div>
                <div className={cn(styles.block, (count === 0 || count === 4) && styles.blockDark)}></div>
            </div>
        </div>
    );
};

