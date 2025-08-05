import React from "react";
import {CrumbsType} from "@/types/types";
import {AI2, MAIN, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from './serviceAIPage.module.sass';
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {ServiceAiForm} from "@/app/(services)/serviceAI/_oneSection";
import Image from "next/image";
import {SliderArticle} from "@/app/(services)/serviceAI/[slug]/_sliderArticle/sliderArticle";
import {BracketText} from "@/app/(services)/serviceAI/[slug]/_bracketText";
import {AiTable} from "@/app/(services)/serviceAI/[slug]/_ai_table";
import {AiVideo} from "@/app/(services)/serviceAI/[slug]/_ai_video/ai_video";
import {PrevArticleComp} from "@/app/blog/_prevArticleComp";
import {TwoSection} from "@/app/(services)/serviceAI/_twoSection/twoSection";
import {SectionsFaq} from "@/app/_sectionsFAQ";
import {TenSection} from "@/app/(services)/serviceAI/_tenSection";


async function getDataPage(slug: string) {

    //const url = `${WP}/ai-sub-pages?acf_format=standard&_fields=acf.${slug}`
    const url = `${WP}/ai-sub-pages?acf_format=standard&_fields=acf`

    const requestData = {
        url,
        method: 'GET',
    };

    const headers = oauth.toHeader(oauth.authorize(requestData));

    const response = await fetch(url, {
        cache: 'no-cache',
        headers: {
            Authorization: headers['Authorization'],
            "Content-Type": "application/x-www-form-urlencoded"

        },
        method: "GET"
    })

    return response.json()
}

const ServiceAIPage = async ({params}: { params: { slug: string } }) => {

    const dataSource = await getDataPage(params.slug)
    const data: any = dataSource[0].acf[params.slug];
    const idx = Object.values(dataSource[0].acf).findIndex((item: any) => item.slug === params.slug)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Искусственный интеллект', url: AI2},
        {label: data.main_title, url: ''},
    ]

    function getPrevNext(arr: any[]) {
        const prev_data = arr[(idx - 1 + arr.length) % arr.length];
        const next_data = arr[(idx + 1) % arr.length];
        const prev = {
            id: idx,
            title: prev_data.main_title,
            slug: prev_data.slug,
            link: `${AI2}/${prev_data.slug}`,
            image: prev_data.main_image,
        }
        const next = {
            id: idx,
            title: next_data.main_title,
            slug: next_data.slug,
            link: `${AI2}/${next_data.slug}`,
            image: next_data.main_image,
        }
        return {prev, next};
    }

    const {prev, next} = getPrevNext(Object.values(dataSource[0].acf));
    console.log('prev', prev)
    console.log('next', next)

    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.title_block}>
                    <div className={styles.title}><Htag tag={'h2'}>{data.main_title}</Htag></div>
                    <div className={styles.forms}>
                        <ServiceAiForm/>
                    </div>
                </div>
                <div className={styles.main_image}>
                    <Image
                        src={data.main_image}
                        alt="main_img"
                        fill={true}
                        //sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
                        style={{
                            objectFit: 'cover',
                        }}
                        quality={100}
                        priority
                    />
                </div>
                <article className={styles.article}>
                    {Object.keys(data.article).map(key => {
                        if (key.startsWith('text_')) {
                            return <div key={key} className={styles.redactor}
                                        dangerouslySetInnerHTML={{__html: data.article[key]}}/>;
                        } else if (key.startsWith('slider_')) {
                            return <SliderArticle key={key} data={Object.values(data.article[key])}/>;
                        } else if (key.startsWith('bracket_')) {
                            return <BracketText key={key} data={data.article[key]}/>;
                        } else if (key.startsWith('table_')) {
                            return <AiTable key={key} data={data.article[key]}/>;
                        } else if (key.startsWith('video_')) {
                            return <AiVideo key={key} url={data.article[key]}/>;
                        }
                        return null;
                    })}
                </article>
                <div className={styles.prev}>
                    <PrevArticleComp prev={prev} next={next}/>
                </div>
                <TwoSection data={dataSource[0].acf} another_title={'Изучите другие ИИ решения'} except={idx}/>
                <div className={styles.faq}>
                    <SectionsFaq data={data.faq} place={'ai'}/>
                </div>
                <TenSection dataSource={data.bottom}/>
            </div>
        </div>
    );
};

export default ServiceAIPage;