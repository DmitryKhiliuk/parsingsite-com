'use client'
import React, {useEffect, useRef, useState} from 'react';
import styles from './bubbleMenu.module.scss'
import cn from "classnames";
import Image from "next/image";

interface BubbleMenu {
    item: number
    callBack: (item: number) => void
    data: any
}

export const BubbleMenu = ({item, callBack, data}: BubbleMenu) => {
    const rootRef = useRef<HTMLElement | null>(null);
    const listRef = useRef<HTMLUListElement | null>(null);


    useEffect(() => {
        rootRef.current?.style.setProperty('--rotateTimes', item.toString());
    }, [item]);

    const handler = (item: number) => {
        callBack(item)
    }

    return (
        <div className={styles.main}>
            <nav ref={rootRef} className={styles.nav}>
                <ul ref={listRef} className={styles.ul}>
                    <li className={styles.li}>
                        <div className={cn(styles.a, item === 0 && styles.active)} autoFocus={true} onClick={() => handler(0)}>
                            <Image
                            src={'/bubbleMenuIcon/calculate.svg'}
                            alt={'customer'}
                            className={styles.svg}
                            width={64}
                            height={64}
                            style={{
                                //objectFit: 'cover',

                            }}
                        />
                            <span>Бухгалтер</span>
                        </div>
                    </li>
                    <li className={styles.li}>
                        <div className={cn(styles.a, item === 1 && styles.active)} onClick={() => handler(1)}>
                            <Image
                            src={'/bubbleMenuIcon/buyer.svg'}
                            alt={'customer'}
                            className={styles.svg}
                            width={64}
                            height={64}
                            style={{
                                //objectFit: 'cover',

                            }}
                        />
                            <span>Закупщик</span>
                        </div>
                    </li>
                    <li className={styles.li}>
                        <div className={cn(styles.a, item === 2 && styles.active)} onClick={() => handler(2)}>
                            <Image
                            src={'/bubbleMenuIcon/owner.svg'}
                            alt={'customer'}
                            className={styles.svg}
                            width={64}
                            height={64}
                            style={{
                                //objectFit: 'cover',

                            }}
                        />
                            <span>Собственник</span>
                        </div>
                    </li>
                    <li className={styles.li}>
                        <div className={cn(styles.a, item === 3 && styles.active)} onClick={() => handler(3)}>
                             <Image
                            src={'/bubbleMenuIcon/seller.svg'}
                            alt={'customer'}
                            className={styles.svg}
                            width={64}
                            height={64}
                            style={{
                                //objectFit: 'cover',

                            }}
                        />
                            <span>Продавец</span>
                        </div>
                    </li>
                    <li className={styles.li}>
                        <div className={cn(styles.a, item === 4 && styles.active)} onClick={() => handler(4)}>
                            <Image
                            src={'/bubbleMenuIcon/storager.svg'}
                            alt={'customer'}
                            className={styles.svg}
                            width={64}
                            height={64}
                            style={{
                                //objectFit: 'cover',

                            }}
                        />
                            <span>Кладовщик</span>
                        </div>
                    </li>
                </ul>
            </nav>
        </div>

    );
};

