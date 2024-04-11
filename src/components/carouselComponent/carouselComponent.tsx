'use client'
import React, {useRef, useState} from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import styles from './carouselComponent.module.sass'
import cn from "classnames";

import {Htag} from "@/components/Htag";
import PageDown from "../../../public/sliderIcons/pageDown.svg";
import PageUp from "../../../public/sliderIcons/pageUp.svg";
import {Modal} from "@/components/modal";

import Image from "next/image";
import {ModalCards} from "@/components/carouselComponent/modalCards";
import {ClientSpeakingCard} from "@/app/_clientSpeaking/card";
import {AboutCard} from "../../app/about/_aboutCard";

interface CarouselComponentPropsType {
    data: {
        url: string,
        title: string,
        description: string}[],
    title: string,
    comp: 'client' | 'about'
}

export const CarouselComponent = ({data, title, comp}: CarouselComponentPropsType) => {

    const [modal, setModal] = useState(false)
    const [modalImg, setModalImg] = useState(-1)
    const onModalHandler = (value: boolean, index: number) => {
        if (comp==='client') {
            setModal(value)
            setModalImg(index)
        }
    }

    const onCloseModalHandler = (value: boolean) => {
        setModal(value)
    }

    let sliderRef:any = useRef(null);
    const next = () => {
        sliderRef.slickNext();
    };
    const previous = () => {
        sliderRef.slickPrev();
    };

    const close = <Image
        src="/icons/headerModalCloseIcon.svg"
        width={32}
        height={32}
        alt="close"
    />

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

    return (
        <section >
            <div className={cn(styles.main)}>
                <div className={styles.titleBox}>
                    <div className={styles.title}>
                        <Htag tag={'h2'}>{title}</Htag>
                    </div>
                    <div className={styles.buttonsTitle}>
                        <PageDown onClick={previous}/>
                        <PageUp onClick={next}/>
                    </div>
                </div>
                <Slider {...settings} ref={slider => {
                    sliderRef = slider
                }} >
                    {data.map((el, index) => {
                        return <div key={el.url} onClick={()=>onModalHandler(true, index)}>
                            {comp === 'client' && <ClientSpeakingCard img={el.url} title={el.title} desc={el.description}/>}
                            {comp === 'about' && <AboutCard img={el.url} title={el.title} desc={el.description}/>}

                        </div>
                    })}
                </Slider>
            </div>
            <Modal callBack={onCloseModalHandler}
                   visible={modal}
                   headerStyle={{background: 'rgba(255,255,255,0)', paddingRight: 165}}
                   contentStyle={{background: 'rgba(255,255,255, 0)'}}
                   closeIcon={close}
                   style={{width: '1000px', height: '100vh', boxShadow: 'none'}}
                   header={''}>
                <ModalCards index={modalImg} data={data}/>
            </Modal>
        </section>

    );
};
