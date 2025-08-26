import React from 'react';
import styles from './sectionMain.module.sass'
import {Htag} from "@/components/Htag";
import {DynamicBlock} from "@/app/(services)/servicesAutoParts/_sectionMain/dynamicBlock";


// Тип пропсов для компонента секции
interface SectionMainInterface {
    data: any
}

export const SectionMain = ({data}:SectionMainInterface) => {
    return (
        // Основная секция с видео-фоном
        <section className={styles.main}>
            {/* Видео-фон секции */}
            <video autoPlay muted loop className={styles.video} >
                <source src="/_next-video/back_video.mp4" type="video/mp4"/>
            </video>
            {/* Затемняющий слой для видео */}
            <div className={styles.back}></div>
            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Блок с заголовком и динамическим списком */}
                    <div className={styles.title}>
                        <Htag tag={'h1title'}>{data.title}</Htag>
                        <div className={styles.dynamicBlock}>
                            <DynamicBlock data={data.dynamic_list}/>
                        </div>
                    </div>

                    {/* Описание секции с перечислением преимуществ */}
                    <div className={styles.desc}>
                        {Object.values(data.List).map((el: any, index) => {
                            return <div key={index}>
                                {/* Заголовок преимущества */}
                                <div className={styles.desc_title}><Htag tag={'h6'}>{el.title_1}</Htag></div>
                                {/* Декоративный разделитель */}
                                <div className={styles.divider}></div>
                                {/* Текст преимущества */}
                                <div className={styles.desc_text}>{el.text_1}</div>
                            </div>
                        })}
                    </div>
                </div>
            </div>
        </section>

    );
};
