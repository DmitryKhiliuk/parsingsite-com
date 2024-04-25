'use client'
import React, {useRef} from 'react';
import styles from './mobileCarousel.module.sass'
import Slider from "react-slick";
import Image from "next/image";
import PageDown from "../../../public/sliderIcons/pageDown.svg";
import PageUp from "../../../public/sliderIcons/pageUp.svg";
import {InfoCard} from "@/components/infoCard";

interface MobileCarouselPropsType {
    data: any
    type: string
}

export const MobileCarousel = ({data, type}: MobileCarouselPropsType) => {

    let sliderRef:any = useRef(null);
    const next = () => {
        sliderRef.slickNext();
    };
    const previous = () => {
        sliderRef.slickPrev();
    };

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        speed: 500,
        autoplaySpeed: 2000,
        centerMode: true,
        cssEase: "linear",
        className: styles.slider,
        variableWidth: true,
        adaptiveHeight: true
    };

    console.log(data)

    return (
        <div className={styles.main}>
            <div className={styles.buttons}>
                <PageDown onClick={previous}/>
                <PageUp onClick={next}/>
            </div>
            <Slider {...settings} ref={slider => {
                sliderRef = slider
            }}>
                {data.map((el) => {
                    if (type === 'infoCard') {
                        return <InfoCard key={el.id} id={el.id}
                                         image={<Image
                                             src={el.src}
                                             width={40}
                                             height={40}
                                             alt={el.title}
                                         />}
                                         title={el.title}
                                         text={el.text}
                                         type={'service'}/>
                    }
                })}
            </Slider>
        </div>
    );
};

