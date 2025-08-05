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


async function getDataPage(slug: string) {

    const url = `${WP}/ai-sub-pages?acf_format=standard&_fields=acf.${slug}`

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
    const data: any = Object.values(dataSource[0].acf)[0];
    console.log(data)

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Искусственный интеллект', url: AI2},
        {label: data.main_title, url: ''},
    ]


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
                    <div className={styles.redactor} dangerouslySetInnerHTML={{ __html: data.article.text_1 }}/>
                    <SliderArticle data={Object.values(data.article.slider_1)} />
                    <BracketText/>
                    <AiTable/>
                </article>
            </div>
        </div>
    );
};

export default ServiceAIPage;