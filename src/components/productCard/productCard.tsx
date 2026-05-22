import React from 'react';
import styles from './productCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import Link from "next/link";
import cn from "classnames";

interface ProductCardPropsType {
    id: string
    image: string
    title: string
    desc: string
    slug: string
    category?: string
    categoryId?: string
    type?: 'categories' | 'tags' | 'cases'
}



export const ProductCard = ({image,title, desc, id, category, categoryId, type, slug}: ProductCardPropsType) => {

    const htmlText = <div dangerouslySetInnerHTML={{ __html: desc }}/>
    const url_place = type === 'cases' ? `/cases/${slug}` : `/product/${slug}`
    return (
        <Link href={url_place} className={styles.main}>
            <div className={styles.imageBox}>
                <div className={styles.image}>
                    <Image
                        src={image}
                        fill={true}
                        alt="img"
                        className={styles.img}
                        priority={true}
                        //quality={100}
                    />
                </div>
            </div>
            <div className={styles.text}>
                <div className={cn(type === 'cases' && styles.title)}><Htag tag={'h3cards'}>{title}</Htag></div>
                <div className={styles.description}>{htmlText}</div>
            </div>
            <div className={styles.bottomBlock}>
               {/* <Link href={`/catalogSearch/${id}?type=${type}&category=${category}&categoryId=${categoryId}`} className={styles.button}>
                    <ButtonComponent apperance={'primary'} type={'button'} size={'small'}><Htag tag={'link'}>Подробнее</Htag></ButtonComponent>
                </Link>*/}

                {type !== 'cases' ? <ButtonComponent apperance={'primary'} type={'button'} size={'small'}><Htag
                    tag={'link'}>Подробнее</Htag></ButtonComponent> :
                    <div className={styles.lastCardButton}><Htag tag={'link'}>Читать далее</Htag></div>}
            </div>
        </Link>
    );
};

