import React from 'react';
import styles from './runningLine.module.sass'
import Image from "next/image";
import cn from "classnames";

interface RunningLinePropsType {
    version: 'white' | 'black'
}


const item = <div className={styles.item}>
    <Image
        src="/elements/pointRunningLine.svg"
        width={50}
        height={50}
        alt="pointRunningLine"
    />
    <div className={styles.text}>
        МЫ В ЦИФРАХ
    </div>
</div>


export const RunningLine = ({version}: RunningLinePropsType) => {
    return (
        <div className={cn(styles.wrap, version === 'black' && styles.wrapBlack)}>
            <div className={styles.itemsWrap}>
                <div className={cn(styles.firstHalf, styles.items)}>
                    {item}
                    {item}
                    {item}
                    {item}
                    {item}
                    {item}
                    {item}
                </div>
            </div>
        </div>
    );
};

