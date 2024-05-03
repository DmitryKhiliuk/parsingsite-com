'use client'
import React, {useRef} from 'react';
import styles from './mobileCarousel.module.sass'
import Slider from "react-slick";
import Image from "next/image";
import PageDown from "../../../public/sliderIcons/pageDown.svg";
import PageUp from "../../../public/sliderIcons/pageUp.svg";
import {InfoCard} from "@/components/infoCard";
import {ArtCard} from "@/components/artCard";
import {getInfo} from "next/dist/server/typescript/utils";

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
        //className: styles.slider,
        variableWidth: true,
        adaptiveHeight: true
    };
/*
    const getArt = () => {
        data.map((el) => {
            <ArtCard key={el.id} id={el.id} url={el.url} title={el.title} description={el.description} type={'pars'}/>
        })
    }
    const art = getArt()

    const getInfoCard = () => {
        data.map((el) => {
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
        })
    }

    const infoCard = getInfoCard()

    const getCard = () => {
        if (type === 'infoCard') {
            return infoCard
        }
        if (type === 'artCard') {
            return art
        }
    }*/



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
                    if (type === 'artCard') {
                        return <ArtCard key={el.id} id={el.id} url={el.url} title={el.title} description={el.description} type={'pars'}/>
                    }
                })}
            </Slider>
        </div>
    );
};

