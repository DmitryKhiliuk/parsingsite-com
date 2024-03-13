'use client'
import React, {useRef} from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import styles from './carousel.module.sass'
import cn from "classnames";
import {clientCard} from "@/data/clientSpeak";
import {Card} from "@/app/_clientSpeaking/carousel/card";
import {Htag} from "@/components/Htag";
import PageDown from "../../../../public/sliderIcons/pageDown.svg";
import PageUp from "../../../../public/sliderIcons/pageUp.svg";

export const Carousel = () => {



    let sliderRef:any = useRef(null);
    const next = () => {
        sliderRef.slickNext();
    };
    const previous = () => {
        sliderRef.slickPrev();
    };

    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: false,
        speed: 500,
        autoplaySpeed: 2000,
        centerMode: true,
        cssEase: "linear",
        className: "center",
    };

    return (
        <section >
            <div className={cn(styles.main)}>
                <div className={styles.titleBox}>
                    <div className={styles.title}>
                        <Htag tag={'h2'}>Что наши клиенты говорят о нас</Htag>
                    </div>
                    <div className={styles.buttonsTitle}>
                        <PageDown onClick={previous}/>
                        <PageUp onClick={next}/>
                    </div>
                </div>
                <Slider ref={slider => {
                    sliderRef = slider
                }} {...settings}>
                    {clientCard.map((el) => {
                        return <Card img={el.url} key={el.url}/>
                    })}
                </Slider>
            </div>
        </section>

    );
};

