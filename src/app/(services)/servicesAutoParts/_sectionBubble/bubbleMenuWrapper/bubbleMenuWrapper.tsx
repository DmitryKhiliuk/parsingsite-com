'use client'
import React, {useState} from 'react';
import {BubbleMenu} from "@/app/(services)/servicesAutoParts/_sectionBubble/bubbleMenuWrapper/bubbleMenu";
import styles from './bubbleMenuWrapper.module.sass'
import {Htag} from "@/components/Htag";

interface BubbleMenuWrapperType {
    data: any
}

export const BubbleMenuWrapper = ({data}: BubbleMenuWrapperType) => {

    const [item, setItem] = useState(0)
    const handler = (item: number) => {
        setItem(item)
    }

    const changedData: any = Object.values(data)
    console.log('changedata',Object.values(changedData))


    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.menu}>
                    <BubbleMenu item={item} callBack={handler} data={changedData}/>
                </div>
                <div className={styles.content}>
                    <div className={styles.title}><Htag tag={'h3'}>{changedData[item].title}</Htag></div>
                    {Object.values(changedData[item]).map((el, index) => {
                        if (index > 1) {
                            return <div key={index} className={styles.text}>{`${el}`}</div>
                        }
                    })}
                    <div className={styles.text}>{changedData[item].text_1}</div>
                </div>
            </div>
        </div>
    );
};

