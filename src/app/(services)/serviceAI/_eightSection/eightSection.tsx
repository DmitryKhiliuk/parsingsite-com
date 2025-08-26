import React from 'react';
import styles from './eightSection.module.sass';
import {Htag} from "@/components/Htag";
import Image from "next/image";

// Тип пропсов для компонента
type PropsType = {
    dataSource: any
}

export const EightSection = ({dataSource}: PropsType) => {
    return (
        // Основная секция
        <section className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h3'}>{dataSource.title}</Htag></div>
                <div className={styles.blocks}>
                    {/* Перебор блоков секции */}
                    {Object.values(dataSource.blocks).map((block: any, index: number) => <div key={index}
                                                                                              className={styles.block}>
                        {/* Заголовок блока */}
                        <div className={styles.title_block}>
                            <Htag tag={'h7'}>{block.title_block}</Htag>
                        </div>
                        <div className={styles.items}>
                            {/* Перебор элементов внутри блока */}
                            {Object.values(block.items).map((item: any, itemIndex: number) => <div key={itemIndex}
                                                                                                   className={styles.item}>
                                {/* Картинка элемента (Image или img) */}
                                <div className={styles.pic}>
                                    {item.width && item.height ? (
                                        <Image
                                            src={item.img}
                                            alt="img"
                                            width={item.width}
                                            height={item.height}
                                            quality={100}
                                        />
                                    ) : (
                                        <img
                                            src={item.img}
                                            alt="img"
                                            style={{ display: 'block' }}
                                        />
                                    )}
                                </div>
                                {/* Название элемента */}
                                <div className={styles.name}>{item.name}</div>
                            </div>)}
                        </div>
                    </div>)}
                </div>
            </div>
        </section>
    );
};
