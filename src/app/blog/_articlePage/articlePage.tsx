import React from 'react';
import styles from './articlePage.module.sass'
import {BLOG, MAIN, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import Image from "next/image";
import dayjs from "dayjs";
import 'dayjs/locale/ru'
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {PrevArticleComp} from "@/app/blog/_prevArticleComp";
import type {Metadata} from "next";
import {CrumbsType} from "@/types/types";

interface ArticlePagePropsType {
    id: string
    previous: string | null
}

dayjs.locale('ru')

async function getPost(id) {

    const url = `${WP}/posts?slug=${id}`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })
    return response.json()
}


export const ArticlePage = async ({id, previous}:ArticlePagePropsType) => {

    const post = await getPost(id)

    const htmlTitle = <div dangerouslySetInnerHTML={{ __html: post[0].title.rendered }}/>



    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Блог', url: previous || BLOG},
        {label: post[0].yoast_head_json.og_title, url: ''},
    ]

    return (
        <article className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.datePost}>
                    <div className={styles.dateItem}>
                        <Image
                            src={'/calendar-02.svg'}
                            width={24}
                            height={24}
                            alt="calendar"
                            className={styles.img}
                            quality={100}
                        />
                        <p>{dayjs(post.date).format('DD MMMM YYYY, hh:mm')}</p>
                    </div>
                    <div className={styles.dateItem}>
                        <Image
                            src={'/clock-01.svg'}
                            width={24}
                            height={24}
                            alt="clock"
                            className={styles.icon}
                            quality={100}
                        />
                        <p>{post[0].yoast_head_json.twitter_misc["Примерное время для чтения"]}</p>
                    </div>
                </div>
                <div className={styles.title}><Htag tag={'h1'}>{htmlTitle}</Htag></div>
                <div className={styles.categories}>
                    <Htag tag={'breadcrumbs'}>Категории:</Htag>
                    {post[0].extended_categories.map((el) => {
                        return <div key={el.id} className={styles.items}>
                            <Link
                                href={`/blog/categories/${el.slug}`}><Htag
                                tag={'breadcrumbs'}>{el.name}</Htag></Link>
                        </div>
                    })}
                </div>
                <div className={styles.categories}>
                    <Htag tag={'breadcrumbs'}>Метки:</Htag>
                    <span style={{width: '15px'}}></span>
                    {post[0].extended_tags.map((el) => {
                        return <div key={el.id} className={styles.items}>
                            <Link href={`/blog/tags/${el.slug}`}><Htag
                                tag={'breadcrumbs'}>{el.name}</Htag></Link>
                        </div>
                    })}
                </div>
                <div className={styles.content}>
                    <div dangerouslySetInnerHTML={{__html: post[0].content.rendered}} />
                </div>
                <div className={styles.prev}><PrevArticleComp prev={post[0].next_post} next={post[0].previous_post}/></div>
            </div>
        </article>
    );
};

