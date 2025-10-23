import React from "react";
import {CrumbsType} from "@/types/types";
import {AI, AI2, MAIN, WP} from "@/const/routes";
import {oauth} from "@/utils/oauth";
import styles from './serviceAIPage.module.sass';
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {ServiceAiForm} from "@/app/(services)/servicesAI/_oneSection";
import Image from "next/image";
import {SliderArticle} from "@/app/(services)/servicesAI/[slug]/_sliderArticle/sliderArticle";
import {BracketText} from "@/app/(services)/servicesAI/[slug]/_bracketText";
import {AiTable} from "@/app/(services)/servicesAI/[slug]/_ai_table";
import {AiVideo} from "@/app/(services)/servicesAI/[slug]/_ai_video/ai_video";
import {PrevArticleComp} from "@/app/blog/_prevArticleComp";
import {TwoSection} from "@/app/(services)/servicesAI/_twoSection/twoSection";
import {TenSection} from "@/app/(services)/servicesAI/_tenSection";
import SectionsFaq from "@/app/_sectionsFAQ/sectionsFAQ";
import {ModalForForm} from "@/components/modalForForm";

// Функция для получения данных страницы по слагу
async function getDataPage(slug: string) {

    //const url = `${WP}/ai-sub-pages?acf_format=standard&_fields=acf.${slug}`
    // Формируем URL для запроса данных
    const url = `${WP}/ai-sub-pages?acf_format=standard&_fields=acf`

    const requestData = {
        url,
        method: 'GET',
    };

    // Формируем заголовки авторизации OAuth
    const headers = oauth.toHeader(oauth.authorize(requestData));

    // Выполняем запрос к API WordPress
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

// Основной компонент страницы сервиса ИИ
const ServiceAIPage = async ({params}: { params: { slug: string } }) => {
    // Получаем данные страницы по слагу
    const dataSource = await getDataPage(params.slug)
    // Извлекаем данные конкретной подстраницы
    const data: any = dataSource[0].acf[params.slug];
    // Индекс текущей страницы среди всех подстраниц
    const idx = Object.values(dataSource[0].acf).findIndex((item: any) => item.slug === params.slug)

    // Массив хлебных крошек для навигации
    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: 'Искусственный интеллект', url: AI},
        {label: data.main_title, url: ''},
    ]

    // Функция для получения предыдущей и следующей статьи
    function getPrevNext(arr: any[]) {
        // Получаем данные предыдущей и следующей статьи
        const prev_data = arr[(idx - 1 + arr.length) % arr.length];
        const next_data = arr[(idx + 1) % arr.length];
        // Формируем объект предыдущей статьи
        const prev = {
            id: idx,
            title: prev_data.main_title,
            slug: prev_data.slug,
            link: `${AI2}/${prev_data.slug}`,
            image: prev_data.main_image,
        }
        // Формируем объект следующей статьи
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
                <div style={{display: 'flex', justifyContent: 'center', marginTop: '20px'}}>
                    <ModalForForm
                        type={'catalog-form'}
                        header={'Оставьте заявку, и мы свяжемся с вами в ближайшее время'}
                        tag={'ИИ' + ' ' + data.main_title}
                        buttonProps={
                            {
                                apperance: 'primary',
                                size: 'large',
                                type: 'button',
                                children: <Htag tag={'link'}>Заказать услугу</Htag>
                            }
                        }
                    />
                </div>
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