import React from 'react';
import styles from './productCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";

interface ProductCardPropsType {
    image: string
    title: string
    desc: string
}

export const ProductCard = ({image,title, desc}: ProductCardPropsType) => {

    const htmlText = <div dangerouslySetInnerHTML={{ __html: desc }}/>
    return (
        <div className={styles.main}>
            <div className={styles.imageBox}>
                <div className={styles.image}>
                    <Image
                        src={image}
                        fill={true}
                        sizes={''}
                        alt="img"
                        className={styles.img}
                        quality={100}
                    />
                </div>
            </div>
            <div className={styles.text}>
                <div className={styles.title}><Htag tag={'h7'}>{title}</Htag></div>
                <div className={styles.description}>{htmlText}</div>
            </div>
            <div className={styles.bottomBlock}>
                <div className={styles.button}>
                    <ButtonComponent apperance={'primary'} type={'button'} size={'small'}><Htag tag={'link'}>Подробнее</Htag></ButtonComponent>
                </div>

            </div>
        </div>
    );
};

