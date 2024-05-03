import React from 'react';
import styles from './articlePage.module.sass'
import {BLOG, MAIN, OLD_URL, URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import {BreadCrumbs} from "@/components/BreadCrumbs";
import Image from "next/image";
import dayjs from "dayjs";
import 'dayjs/locale/ru'
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {PrevArticleComp} from "@/app/blog/_prevArticleComp";
import type {Metadata} from "next";

interface ArticlePagePropsType {
    id: string
    type: string
    category: string
    categoryId: string
}

dayjs.locale('ru')

async function getPost(id) {

    const url = `${WP}/posts/${id}`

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

async function getName(src:string) {

    const url = src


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

export const ArticlePage = async ({id, type, category, categoryId}:ArticlePagePropsType) => {

    const post = await getPost(id)

    const namesFunc = (type: string) => {
        let url = `${WP}/${type}?include=`
        let variable = []
        type === 'tags' ? variable = post.tags : variable = post.categories
        variable.map((el) => {
            url = url + `${el},`
        })
        return url
    }
    const urlCat = namesFunc(`categories`)
    const urlTag = namesFunc(`tags`)

    const dataCategories = await getName(urlCat)
    const dataTags = await getName(urlTag)

    const htmlTitle = <div dangerouslySetInnerHTML={{ __html: post.title.rendered }}/>

    const categories: {name: string, id: string}[] = []
    dataCategories.forEach((el) => categories.push({name: el.name, id: el.id}))

    const tags: {name: string, id: string}[] = []
    dataTags.forEach((el) => tags.push({name: el.name, id: el.id}))



    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Блог', url: BLOG},
        {label: category, url: `${BLOG}/${type}/${categoryId}?per_page=9`},
        {label: post.yoast_head_json.og_title, url: ''},
    ]



    const getContent = () => {
        const regExp = new RegExp(`${OLD_URL}`, 'g')
        return post.content.rendered.replace(regExp, URL)
    }

    const content = getContent()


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
                        <p>{dayjs(post.date).format('DD MMMM YYYY; hh:mm')}</p>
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
                        <p>{post.yoast_head_json.twitter_misc["Примерное время для чтения"]}</p>
                    </div>
                </div>
                <div className={styles.title}><Htag tag={'h1'}>{htmlTitle}</Htag></div>
                <div className={styles.categories}>
                    <Htag tag={'breadcrumbs'}>Категории:</Htag>
                    {categories.map((el) => {
                        return <div key={el.id} className={styles.items}>
                            <Link
                                href={`/blog/categories/${el.id}?per_page=9`}><Htag
                                tag={'breadcrumbs'}>{el.name}</Htag></Link>
                        </div>
                    })}
                </div>
                <div className={styles.categories}>
                    <Htag tag={'breadcrumbs'}>Метки:</Htag>
                    <span style={{width: '15px'}}></span>
                    {tags.map((el) => {
                        return <div key={el.id} className={styles.items}>
                            <Link href={`/blog/tags/${el.id}?per_page=9`}><Htag
                                tag={'breadcrumbs'}>{el.name}</Htag></Link>
                        </div>
                    })}
                </div>
                {/*<div className={styles.image}>
                    <Image
                        src={post.yoast_head_json.og_image[0].url}
                        fill={true}
                        alt="img"
                        className={styles.img}
                        quality={100}
                    />
                </div>*/}
                <div className={styles.content}>
                    <div dangerouslySetInnerHTML={{__html: content}} />
                </div>
                <div className={styles.prev}><PrevArticleComp id={id}/></div>
            </div>
        </article>
    );
};

