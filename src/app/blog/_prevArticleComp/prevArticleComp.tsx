import React from 'react';
import styles from './prevArticleComp.module.sass'
import {OLD_URL, URL, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import Link from "next/link";
import Image from "next/image";
import {Htag} from "@/components/Htag";
import IconLeft from '../../../../public/IconsLeft.svg'
import IconRight from '../../../../public/IconsRight.svg'
import {log} from "node:util";


interface PrevArticleCompPropsType {
    id: string
}

async function getPosts() {

    const url = `${WP}/search?subtype=post&per_page=100`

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

async function getPost(id) {

    const url = `${WP}/posts/${id}`;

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

export const PrevArticleComp = async ({id}: PrevArticleCompPropsType) => {

    const posts = await getPosts()
    const getOtherPosts = () => {
        let res: { title: string, id: string }[] = []
        for (let i = 0; i < posts.length; i++) {
            if (posts[i].id === +id && i !== 0 && i !== posts.length - 1) {
                res.push({title: posts[i - 1].title , id: posts[i - 1].id}, {title: posts[i + 1].title, id: posts[i + 1].id})
            }
            if (posts[i].id === +id && i === 0) {
                res.push({title: posts[posts.length - 1].title,  id: posts[posts.length - 1].id}, {title: posts[i + 1].title, id: posts[i + 1].id})
            }
            if (posts[i].id === +id && i === posts.length - 1) {
                res.push({title: posts[i - 1].title, id: posts[i - 1].id}, {title: posts[0].title, id: posts[0].id})
            }
        }
        return res
    }
    const otherPosts = getOtherPosts()

    const prevPost = await getPost(otherPosts[0].id)
    const nextPost = await getPost(otherPosts[1].id)

    const newUrlPrev = prevPost.yoast_head_json.og_image[0].url.replace(OLD_URL, URL)
    const newUrlNext = nextPost.yoast_head_json.og_image[0].url.replace(OLD_URL, URL)
    const htmlTitlePrev = <div dangerouslySetInnerHTML={{ __html: otherPosts[0].title.toUpperCase() }}/>
    const htmlTitleNext = <div dangerouslySetInnerHTML={{ __html: otherPosts[1].title.toUpperCase() }}/>

    console.log(newUrlPrev)
    return (
        <div className={styles.main}>
            <Link className={styles.prevBlock} href={`/blog/${otherPosts[0].id}?type=categories&category=Все%20категории&categoryId=all`} style={{backgroundImage: `url(${newUrlPrev})`, backgroundBlendMode: 'multiply'}}>
                <div className={styles.imgPrev}></div>
                <div className={styles.prevText}>
                    <div className={styles.textBlock}>
                        <IconLeft className={styles.img}/>
                        <p className={styles.txt}>Предыдущий пост</p>
                    </div>
                    <div className={styles.title}>
                        <Htag tag={'h6'}>{htmlTitlePrev}</Htag>
                    </div>
                </div>
                {/*<Image
                    src={prevPost.yoast_head_json.og_image[0].url}
                    layout={'fill'}
                    alt="prev"
                    className={styles.imgPrev}
                />*/}
            </Link>
            <Link className={styles.nextBlock}
                  href={`/blog/${otherPosts[1].id}?type=categories&category=Все%20категории&categoryId=all`}
                  style={{backgroundImage: `url(${newUrlNext})`, backgroundBlendMode: 'multiply'}}>
                <div className={styles.imgNext}></div>
                <div className={styles.nextText}>
                    <div className={styles.textBlock}>
                        <p className={styles.txt}>Следующий пост</p>
                        <IconRight className={styles.img}/>
                    </div>
                    <div className={styles.title}>
                        <Htag tag={'h6'}>{htmlTitleNext}</Htag>
                    </div>
                </div>
                {/*<Image
                    src={nextPost.yoast_head_json.og_image[0].url}
                    layout={'fill'}
                    alt="next"
                    className={styles.imgNext}
                />*/}
                {/*<img src={nextPost.yoast_head_json.og_image[0].url} alt="prv" className={styles.imgNext}/>*/}
            </Link>
            {/* <Link href={`/blog/${otherPosts[0].id}?type=categories&category=Все%20категории&categoryId=all`}>{otherPosts[0].title}</Link>
            <Link href={`/blog/${otherPosts[1].id}?type=categories&category=Все%20категории&categoryId=all`}>{otherPosts[1].title}</Link>*/}
        </div>
    );
};

