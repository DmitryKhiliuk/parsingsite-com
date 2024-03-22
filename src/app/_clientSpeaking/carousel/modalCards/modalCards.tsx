import React from 'react';
import styles from './modalCards.module.sass'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import {clientCard} from "@/data/clientSpeak";
import {Card} from "@/app/_clientSpeaking/carousel/card";
import Image from "next/image";
import cn from "classnames";
import PageDown from "../../../../../public/sliderIcons/pageDown.svg";
import PageUp from "../../../../../public/sliderIcons/pageUp.svg";
import {PageUpButton} from "@/app/_clientSpeaking/carousel/modalCards/pageUpButton";

interface ModalCardsPropsType {
    index: number
}

const SamplePrevArrow = (props:any) => {
    const { className, style, onClick } = props;
    return(
        <div onClick={onClick} className={`arrow ${className}`} style={{opacity: 1, left: -40}}>
            <PageDown style={{position: 'relative', bottom: 35, left: -30,  fill: '#FFFFFF'}}/>
        </div>
    )
}

function SampleNextArrow(props:any) {
    const { className, style, onClick } = props;
    return(
        <div onClick={onClick} className={`arrow ${className}`} style={{opacity: 1, right: -40}}>
            <PageUp style={{position: 'relative', bottom: 35, fill: '#FFFFFF'}}/>
        </div>
    )
}
export const ModalCards = ({index}:ModalCardsPropsType) => {

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: index,
        nextArrow: <SampleNextArrow/>,
        prevArrow: <SamplePrevArrow />
    };

    return (
        <div className={cn("slider-container", styles.main)}>
            <Slider {...settings}>
                {clientCard.map((el) => {
                    return <div key={el.url} className={styles.item}>
                        <Image
                            src={el.url}
                            fill={true}
                            //width={450}
                            //height={450}
                            objectFit={'contain'}
                            alt="srvice1"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                })}
            </Slider>
        </div>
    );
};

