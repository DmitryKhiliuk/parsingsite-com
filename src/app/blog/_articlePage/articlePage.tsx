import React from "react";
import styles from "./articlePage.module.sass";
import { BLOG, MAIN, WP } from "@/const/routes";
import { oauth } from "@/utils/oauth";
import { BreadCrumbs } from "@/components/BreadCrumbs";
import Image from "next/image";
import dayjs from "dayjs";
import "dayjs/locale/ru";
import { Htag } from "@/components/Htag";
import Link from "next/link";
import { PrevArticleComp } from "@/app/blog/_prevArticleComp";
import type { Metadata } from "next";
import { CrumbsType } from "@/types/types";
import { getPost } from "@/requests/blog/forBlog";
import { ProductsInBlog } from "@/components/productsInBlog/productsInBlog";
import { Comments } from "@/app/blog/_comments";
import { LazyLoad } from "@/components/_lazyLoad";

interface ArticlePagePropsType {
    slug: string;
    previous: string | null;
}

dayjs.locale("ru");

export const ArticlePage = async ({ slug, previous }: ArticlePagePropsType) => {
    // Получаем пост по id
    const post = await getPost(slug);

    // Формируем HTML для заголовка статьи
    const htmlTitle = (
        <div dangerouslySetInnerHTML={{ __html: post[0].title.rendered }} />
    );

    // Формируем массив хлебных крошек для навигации
    const crumbs: CrumbsType[] = [
        { label: "Главная", url: MAIN },
        { label: "Блог", url: previous || BLOG },
        { label: post[0].yoast_head_json.og_title, url: "" },
    ];

    const separatedContent = post[0].content.rendered.split("<p>insert</p>");
    const getViewContent = () => {
        if (separatedContent.length > 1) {
            return separatedContent.map((el, i) => {
                return (
                    <div key={i}>
                        <div
                            className={styles.content}
                            dangerouslySetInnerHTML={{ __html: el }}
                        />
                        <div className={styles.insert}>
                            {i === 0 && <ProductsInBlog />}
                        </div>
                    </div>
                );
            });
        } else {
            return (
                <div
                    className={styles.content}
                    dangerouslySetInnerHTML={{
                        __html: post[0].content.rendered,
                    }}
                />
            );
        }
    };

    return (
        <article className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    {/* Хлебные крошки */}
                    <BreadCrumbs data={crumbs} />
                </div>
                <div className={styles.datePost}>
                    <div className={styles.dateItem}>
                        {/* Иконка календаря и дата публикации */}
                        <Image
                            src={"/calendar-02.svg"}
                            width={24}
                            height={24}
                            alt="calendar"
                            className={styles.img}
                            quality={100}
                        />
                        <p>
                            {dayjs(post[0].date).format("DD MMMM YYYY, HH:mm")}
                        </p>
                    </div>
                    <div className={styles.dateItem}>
                        {/* Иконка часов (время публикации) */}
                        <Image
                            src={"/clock-01.svg"}
                            width={24}
                            height={24}
                            alt="clock"
                            className={styles.icon}
                            quality={100}
                        />
                        <p>
                            {
                                post[0].yoast_head_json.twitter_misc[
                                    "Примерное время для чтения"
                                ]
                            }
                        </p>
                    </div>
                </div>
                <div className={styles.title}>
                    <Htag tag={"h1"}>{htmlTitle}</Htag>
                </div>
                <div className={styles.categories}>
                    <Htag tag={"breadcrumbs"}>Категории:</Htag>
                    {post[0].extended_categories.map((el) => {
                        return (
                            <div key={el.id} className={styles.items}>
                                <Link href={`/blog/categories/${el.slug}`}>
                                    <Htag tag={"breadcrumbs"}>{el.name}</Htag>
                                </Link>
                            </div>
                        );
                    })}
                </div>
                <div className={styles.categories}>
                    <Htag tag={"breadcrumbs"}>Метки:</Htag>
                    <span style={{ width: "15px" }}></span>
                    {post[0].extended_tags.map((el) => {
                        return (
                            <div key={el.id} className={styles.items}>
                                <Link href={`/blog/tags/${el.slug}`}>
                                    <Htag tag={"breadcrumbs"}>{el.name}</Htag>
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {getViewContent()}

                <LazyLoad
                    placeholder={
                        <div
                            style={{
                                textAlign: "center",
                                padding: "40px",
                                color: "#888",
                            }}
                        >
                            Загрузка комментариев...
                        </div>
                    }
                >
                    <Comments slug={slug} />
                </LazyLoad>

                <div className={styles.prev} style={{ marginTop: 20 }}>
                    <PrevArticleComp
                        prev={post[0].next_post}
                        next={post[0].previous_post}
                    />
                </div>
            </div>
        </article>
    );
};
