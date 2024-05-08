import React from 'react';
import styles from './productCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import {URL} from "@/const/routes";
import {oauth} from "@/utils/oauth";

interface ProductCardPropsType {
    id: string
    image: string
    title: string
    desc: string
    slug: string
    category?: string
    categoryId?: string
    type?: 'categories' | 'tags'
}



export const ProductCard = ({image,title, desc, id, category, categoryId, type, slug}: ProductCardPropsType) => {

    const htmlText = <div dangerouslySetInnerHTML={{ __html: desc }}/>
    return (
        <div className={styles.main}>
            <div className={styles.imageBox}>
                <div className={styles.image}>
                    <Image
                        src={image}
                        fill={true}
                        alt="img"
                        className={styles.img}
                        priority={true}
                    />
                </div>
            </div>
            <div className={styles.text}>
                <div className={styles.title}><Htag tag={'h7'}>{title}</Htag></div>
                <div className={styles.description}>{htmlText}</div>
            </div>
            <div className={styles.bottomBlock}>
               {/* <Link href={`/catalogSearch/${id}?type=${type}&category=${category}&categoryId=${categoryId}`} className={styles.button}>
                    <ButtonComponent apperance={'primary'} type={'button'} size={'small'}><Htag tag={'link'}>Подробнее</Htag></ButtonComponent>
                </Link>*/}
                <Link href={`/product/${slug}`} className={styles.button}>
                    <ButtonComponent apperance={'primary'} type={'button'} size={'small'}><Htag tag={'link'}>Подробнее</Htag></ButtonComponent>
                </Link>

            </div>
        </div>
    );
};

