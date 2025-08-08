'use client'
import React, {Suspense, useRef} from 'react';
import styles from './mainSection.module.sass'
import {Htag} from "@/components/Htag";
import {Balls2} from "@/components/balls";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Link from "next/link";
import Slider from "@/app/_mainSection/slider/slider";


interface MainSectionPropsType {
   data: any;
   place: 'parts' | 'main'
}

const MainSection = ({data, place}: MainSectionPropsType) => {

    gsap.registerPlugin(ScrollToPlugin)

    const handleScroll = (event) => {

        if (event.deltaY > 0) {

            gsap.to(window, {duration: 0.1, scrollTo: '#ourServices'})

        }
        if (event.deltaY < 0) {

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
                        <Htag tag={'h1title'}>{data.title}</Htag>
                    </div>
                    <ol className={styles.list}>
                        {Object.values(data.desc).map((el:any) => {
                            if (place === 'main') {
                                return <li key={el} className={styles.item}>
                                    <div className={styles.point}></div>
                                    <p>{el}</p>
                                </li>
                            }
                            if (place === 'parts') {
                                return <li key={el} className={styles.item}>
                                    <div className={styles.point}></div>
                                    <Link href={'#'}><p>{el}</p></Link>
                                </li>
                            }

                        })}
                    </ol>
                </header>
                <div className={styles.slider}>
                    <Suspense fallback={<div/>}><Slider data={data.slider}/></Suspense>
                </div>
            </div>
        </section>
    );
};
export default MainSection;

