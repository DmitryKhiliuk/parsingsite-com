import React from 'react';
import styles from './sectionThreeMonitoring.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";

export const SectionThreeMonitoring = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.topContent}>
                        <div className={styles.title}><Htag tag={'h2'}>Как мониторинг цен влияет на продажи?</Htag></div>
                        <div className={styles.leftBox}>
                            <div className={styles.text}>Примером может служить ситуация, когда перед запуском новой модели смартфонов производитель снижает цены на старые модели. В результате, магазины с наименьшими ценами привлекают больше покупателей. Аналогично при уменьшении количества предложений на рынке, своевременный мониторинг позволяет оперативно повысить цены, увеличивая прибыль.</div>
                            <Link href={'#exampleMonitoring'} className={styles.button}>
                                <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}>
                                    <Htag tag={'link'}>Смотреть примеры работ</Htag>
                                </ButtonComponent>
                            </Link>
                        </div>
                    </div>
                    <div className={styles.image}>
                        <Image
                            src={'/services/monitoring/thrityImage.svg'}
                            fill={true}
                            alt="monit"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
            </div>

        </section>
    );
};

