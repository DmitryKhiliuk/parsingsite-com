import React from 'react';
import styles from './prevArticleComp.module.sass'
import {BLOG, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import Image from "next/image";
import {Htag} from "@/components/Htag";
import IconLeft from '../../../../public/IconsLeft.svg'
import IconRight from '../../../../public/IconsRight.svg'


interface PrevArticleCompPropsType {
    prev: {
        id: number
        title: string
        slug: string,
        link: string
        image: any
    }
    next: {
        id: number
        title: string
        slug: string,
        link: string
        image: any
    }

}


export const PrevArticleComp = async ({prev, next}: PrevArticleCompPropsType) => {

    return (
        <div className={styles.main}>
            {prev && <Link className={styles.prevBlock} href={prev.link}>
                <div className={styles.prevText}>
                    <div className={styles.textBlock}>
                        <IconLeft className={styles.img}/>
                        <p className={styles.txt}>Предыдущий пост</p>
                    </div>
                    <div className={styles.title}>
                        <Htag tag={'h6'}>{prev.title.toUpperCase()}</Htag>
                    </div>
                </div>
                <Image
                    src={prev.image?.full || prev.image}
                    layout={'fill'}
                    alt="prev"
                    className={styles.imgPrev}
                />
            </Link>}
            {next && <Link className={styles.nextBlock} href={next.link}>
                <div className={styles.nextText}>
                    <div className={styles.textBlock}>
                        <p className={styles.txt}>Следующий пост</p>
                        <IconRight className={styles.img}/>
                    </div>
                    <div className={styles.title}>
                        <Htag tag={'h6'}>{next.title.toUpperCase()}</Htag>
                    </div>
                </div>
                <Image
                    src={next.image?.full || next.image}
                    layout={'fill'}
                    alt="next"
                    className={styles.imgNext}
                />
            </Link>}
        </div>
    );
};

