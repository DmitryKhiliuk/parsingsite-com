import React from 'react';
import styles from './eightSection.module.sass';
import {Htag} from "@/components/Htag";
import Image from "next/image";

type PropsType = {
    dataSource: any
}

export const EightSection = ({dataSource}: PropsType) => {
    console.log('dadasdasdas', dataSource.title)
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.title}><Htag tag={'h3'}>{dataSource.title}</Htag></div>
                <div className={styles.blocks}>
                    {Object.values(dataSource.blocks).map((block: any, index: number) => <div key={index}
                                                                                              className={styles.block}>
                        <div className={styles.title_block}>
                            <Htag tag={'h7'}>{block.title_block}</Htag>
                        </div>
                        <div className={styles.items}>
                            {Object.values(block.items).map((item: any, itemIndex: number) => <div key={itemIndex}
                                                                                                   className={styles.item}>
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
                                <div className={styles.name}>{item.name}</div>
                            </div>)}
                        </div>
                    </div>)}
                </div>
            </div>
        </section>
    );
};
