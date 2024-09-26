import React from 'react';
import styles from './secondSection.module.sass'
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Image from "next/image";
import Link from "next/link";
import {CATALOG} from "@/const/routes";

interface SecondSectionInterface {
    data: any
}

export const SecondSection = ({data}:SecondSectionInterface) => {

    //const dataSection =( Object.values(data) as { [keyof: string]: any })
    const htmlDesc = <div dangerouslySetInnerHTML={{ __html: data.text}}/>

    return (
        <section className={styles.container}>
            <div className={styles.secondContent}>
                <div className={styles.leftContent}>
                    <div className={styles.secondText}>
                        <div className={styles.secondTitle}>
                            <Htag tag={'h1'}>{data.title}</Htag>
                        </div>
                        <div className={styles.secondSubTitle}>
                            <Htag tag={'h7'}>{data.subtitle}</Htag>
                        </div>
                        <div className={styles.secondDesc}>{htmlDesc}</div>
                    </div>
                    <Link href={`${CATALOG}`} className={styles.secondButton}>
                        <ButtonComponent apperance={'primary'} type={'submit'} size={'large'}>
                            <Htag tag={'link'}>Смотреть примеры работ</Htag>
                        </ButtonComponent>
                    </Link>
                </div>
                <div className={styles.secondImage}>
                    <div className={styles.largeImg}>
                        <Image
                            src={data.image}
                            fill={true}
                            alt="about"
                            className={styles.imgLarge}
                            quality={100}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

