import React from 'react';
import styles from './blogCard.module.sass'
import Image from "next/image";
import dayjs from "dayjs";
import 'dayjs/locale/ru'
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {OLD_URL, URL} from "@/const/routes";

interface BlogCard {
    id: string
    date: string
    title: string
    url: string
    description: string
    category: string
    categoryId: string
    type: 'categories' | 'tags'
}

dayjs.locale('ru')

export const BlogCard = ({id,date,title,url,description, category, categoryId, type}:BlogCard) => {

    const htmlTitle = <div dangerouslySetInnerHTML={{ __html: title }}/>
    const htmlDescription = <div dangerouslySetInnerHTML={{ __html: description }}/>

    const cut = (htmlDescription) => {
        return htmlDescription.length > 83 ? `${htmlDescription.slice(0, 83)}…` : htmlDescription
    }

    const desc = cut(htmlDescription)

    const newUrl = url.replace(OLD_URL, URL)

    return (
        <div className={styles.main}>
            <div className={styles.content}>
                <div className={styles.image}>
                    {/*<Image
                        src={url}
                        fill={true}
                        alt="img"
                        className={styles.img}
                        quality={100}
                    />*/}
                    <img className={styles.img} src={newUrl} alt={'blog'}/>
                </div>
                <div className={styles.rightPanel}>
                    <div className={styles.date}><Htag tag={'breadcrumbs'}>{dayjs(date).format('DD MMMM YYYY')}</Htag>
                    </div>
                    <div className={styles.title}><Htag tag={'h7'}>{htmlTitle}</Htag></div>
                    <div className={styles.desc}>{htmlDescription}</div>
                    <div className={styles.lastCardButton}><Link href={`/blog/${id}?type=${type}&category=${category}&categoryId=${categoryId}`}><Htag tag={'link'}>Читать далее</Htag></Link></div>
                </div>
            </div>
        </div>
    );
};

