'use client'
import React, {useRef} from 'react';
import styles from './mainSection.module.sass'
import {Htag} from "@/components/Htag";
import {Slider} from "@/app/_mainSection/slider";
import {Balls2} from "@/components/balls";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";


interface MainSectionPropsType {
   data: any;
}

export const MainSection = ({data}: MainSectionPropsType) => {

    gsap.registerPlugin(ScrollToPlugin)

    const handleScroll = (event) => {
        console.log(event.deltaY)
        if (event.deltaY > 0) {

            gsap.to(window, {duration: 0.1, scrollTo: '#ourServices'})

        }
        if (event.deltaY < 0) {
            console.log(event.deltaY)
            gsap.to(window, {duration: 0, scrollTo: 0})
        }

    }

    return (
        <section className={styles.main}>
            <div onWheel={handleScroll} className={styles.balls}>
                <Balls2 colorBall={'rgba(0,0,0,0.1)'}/>
            </div>
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.title}>
                        <Htag tag={'h1title'}>Парсинг сайтов<br/> и мониторинг цен</Htag>
                    </div>
                    <ol className={styles.list}>
                        {Object.values(data.desc).map((el:any) => {
                            return <li key={el} className={styles.item}>
                                <div className={styles.point}></div>
                                <p>{el}</p>
                            </li>
                        })}
                    </ol>
                </header>
                <div className={styles.slider}>
                    <Slider data={data.slider}/>
                </div>
            </div>
        </section>
    );
};

