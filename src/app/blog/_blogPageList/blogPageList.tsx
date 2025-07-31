import React from 'react';

import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {CatalogMenu} from "@/components/catalogMenu/catalogMenu";
import {BlogCard} from "@/app/blog/_blogCard";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import styles from '@/app/blog/_blogPageList/blogPageList.module.sass';

type PropsType = {
    crumbs: { label: string, url: string }[],
    title: string,
    cat: any[],
    searchParams: { [key: string]: string }
}

export const BlogPageList = ({crumbs, cat, searchParams, title}: PropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.topPanel}>
                <nav className={styles.crumbs}><BreadCrumbs data={crumbs}/></nav>
                <div className={styles.title}><Htag tag={'h1'}>{title}</Htag></div>
            </div>
            <CatalogMenu type={'blog'}/>
            <div className={styles.cards}>
                {cat[0].map((el) => {

                    return <BlogCard key={el.id}
                                     id={el.id}
                                     slug={el.slug}
                                     date={el.date}
                                     title={el.title.rendered}
                                     description={el.excerpt.rendered}
                                     url={el.yoast_head_json.og_image[0].url}
                    />


                })}
            </div>
            {cat[1] > cat[0].length && <div className={styles.button}>
                <Link scroll={false} href={{query: {per_page: (((+searchParams.per_page ? +searchParams.per_page : 9) + 9).toString())}}}>
                    <ButtonComponent apperance={'secondary'} size={'large'} type={'button'}>
                        <Htag tag={'link'}>Загрузить еще</Htag>
                    </ButtonComponent>
                </Link>
            </div>}

        </div>
    );
};

