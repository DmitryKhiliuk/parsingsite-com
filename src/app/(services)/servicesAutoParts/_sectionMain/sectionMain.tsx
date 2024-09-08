import React from 'react';
import styles from './sectionMain.module.sass'
import {Htag} from "@/components/Htag";
import {DynamicBlock} from "@/app/(services)/servicesAutoParts/_sectionMain/dynamicBlock";

interface SectionMainInterface {
    data: any
}

export const SectionMain = ({data}:SectionMainInterface) => {
    console.log(Object.values(data.List))
    return (
        <section className={styles.main}>
            <video autoPlay muted loop className={styles.video} >
                <source src="/_next-video/back_video.mp4" type="video/mp4"/>
            </video>
            <div className={styles.back}></div>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.title}>
                        <Htag tag={'h1title'}>{data.title}</Htag>
                        <div className={styles.dynamicBlock}>
                            <DynamicBlock data={data.dynamic_list}/>
                        </div>
                    </div>

                    <div className={styles.desc}>
                        {Object.values(data.List).map((el: any, index) => {
                            return <div key={index}>
                                <div className={styles.desc_title}><Htag tag={'h6'}>{el.title_1}</Htag></div>
                                <div className={styles.divider}></div>
                                <div className={styles.desc_text}>{el.text_1}</div>
                            </div>
                        })}
{/*
                        <div className={styles.desc_title}><Htag tag={'h6'}>Lorem ipsum dolor sit.</Htag></div>
                        <div className={styles.divider}></div>
                        <div className={styles.desc_text}>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                            Adipisci aliquam aut corporis dignissimos eius enim et illo quis. Ad adipisci consectetur
                            consequatur, culpa dolorem eos ipsa iste quod velit voluptatibus?
                        </div>
                        <div className={styles.desc_title}><Htag tag={'h6'}>Lorem ipsum dolor sit.</Htag></div>
                        <div className={styles.divider}></div>
                        <div className={styles.desc_text}>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                            Adipisci aliquam aut corporis dignissimos eius enim et illo quis. Ad adipisci consectetur
                            consequatur, culpa dolorem eos ipsa iste quod velit voluptatibus?
                        </div>
                        <div className={styles.desc_title}><Htag tag={'h6'}>Lorem ipsum dolor sit.</Htag></div>
                        <div className={styles.divider}></div>
                        <div className={styles.desc_text}>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                            Adipisci aliquam aut corporis dignissimos eius enim et illo quis. Ad adipisci consectetur
                            consequatur, culpa dolorem eos ipsa iste quod velit voluptatibus?
                        </div>
                        <div className={styles.desc_title}><Htag tag={'h6'}>Lorem ipsum dolor sit.</Htag></div>
                        <div className={styles.divider}></div>
                        <div className={styles.desc_text}>Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                            Adipisci aliquam aut corporis dignissimos eius enim et illo quis. Ad adipisci consectetur
                            consequatur, culpa dolorem eos ipsa iste quod velit voluptatibus?
                        </div>*/}
                    </div>
                </div>
            </div>
        </section>

    );
};

