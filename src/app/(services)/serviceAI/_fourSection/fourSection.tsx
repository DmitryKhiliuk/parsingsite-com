import {Htag} from '@/components/Htag';
import styles from './fourSection.module.sass';
import Image from "next/image";
import React from "react";

export const FourSection = () => {
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.block}>
                    <div className={styles.title}><Htag tag={'h3'}>Внедрение ИИ в бизнес: 3 ключевых этапа</Htag></div>
                    <div className={styles.content}>
                        <div className={styles.picture}>
                            <div className={styles.shadow}></div>
                            <Image
                                src="/ai_pic/certificate.jpg"
                                alt="certificate"
                                className={styles.img}
                                width={450}
                                height={300}
                                quality={100}
                                style={{ borderRadius: 16, objectFit: 'contain' }}
                            />
                        </div>
                        <div className={styles.dynamic_content}>
                            <nav className={styles.nav}></nav>
                            <div className={styles.subtitle}></div>
                            <ul className={styles.list}></ul>
                            <div className={styles.price}></div>
                            <div className={styles.text}></div>
                            <div className={styles.buttonsBlock}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
