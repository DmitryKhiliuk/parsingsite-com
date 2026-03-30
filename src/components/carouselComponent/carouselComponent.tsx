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
import {InfoCard} from "@/components/infoCard";
import {ArtCard} from "@/components/artCard";
import {ProductCard} from "@/components/productCard";
import {PersonalCard} from "@/app/about/_personalCard";
import {ImageCard} from "@/app/(services)/servicesAutoParts/_sectionInterBlocks/imageCard";
import {ClientSpeakAi} from "@/components/clientSpeakAi";

interface CarouselComponentPropsType {
    data: any
    title?: string,
    comp: 'client' | 'about'| 'infoCard' | 'artCard' | 'productCard' | 'personal' | 'imageCard' | 'clientAi',
    size?: string,
}

export const CarouselComponent = ({data, title, comp, size}: CarouselComponentPropsType) => {

    const [modal, setModal] = useState(false)
    const [modalImg, setModalImg] = useState(-1)
    const onModalHandler = (value: boolean, index: number) => {
        /*if (comp==='client') {
            setModal(value)
            setModalImg(index)
        }*/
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
        adaptiveHeight: true,
    };
    return (
        <section >
            <div className={cn(styles.main)} style={comp==='productCard'? {paddingBottom: "40px"} : {marginBottom: 0}}>
                <div className={styles.titleBox} style={comp==='productCard'? {marginBottom: "20px"} : {marginBottom: "90px"}}>
                    <div className={cn(comp === 'clientAi' ? styles.titleAi : styles.title)} style={comp==='productCard'? {display: "none"} : {display: 'block'}}>
                        {comp === 'clientAi' ? <div><Htag tag={'h3'}>{title}</Htag></div> : <Htag tag={'h2'}>{title}</Htag>}
                    </div>
                    <div className={styles.buttonsTitle}>
                        <PageDown onClick={previous} style={{stroke: comp==='imageCard' ? '#FFF' : '#242424'}}/>
                        <PageUp onClick={next} style={{stroke: comp==='imageCard' ? '#FFF' : '#242424'}}/>
                    </div>
                </div>
                <Slider {...settings} ref={slider => {
                    sliderRef = slider
                }} >
                    {data.map((el, index) => {
                        return <div key={index} onClick={()=>onModalHandler(true, index)}>
                            {/*{comp === 'client' && <ClientSpeakingCard img={el.url!} title={el.title!} desc={el.description}/>}*/}
                            {['clientAi', 'client'].includes(comp) && <ClientSpeakAi text={el.text} name={el.name} link={el.link} img={el.img} rating={el.rating} date={el.date} />}
                            {comp === 'about' && <AboutCard img={el.url!} title={el.title!} desc={el.description}/>}
                            {comp === 'infoCard' && <InfoCard id={el.id!}
                                                              size={size}
                                                              image={<Image
                                                                  src={el.src!}
                                                                  width={40}
                                                                  height={40}
                                                                  alt={el.title!}
                                                              />}
                                                              title={el.title!}
                                                              text={el.text!}
                                                              type={'service'}/>}
                            {comp === 'artCard' && <ArtCard key={el.id} id={el.id} url={el.url} title={el.title} description={el.description} type={'pars'}/>}
                            {comp === 'productCard' && <ProductCard
                                                                    id={el.databaseId}
                                                                    image={el.image?.sourceUrl ? el.image?.sourceUrl : '/product-default.png'}
                                                                    title={el.name}
                                                                    slug={el.slug}
                                                                    desc={el.shortDescription}
                                                                    type={'categories'}
                            />}
                            {comp === 'personal' && <PersonalCard key={el.id} id={el.id} url={el.url} name={el.name} desc={el.desc} role={el.role} contacts={el.contacts}/>}
                            {comp === 'imageCard' && <ImageCard key={el.id} url={el.url} title={el.title} desc={el.desc}/>}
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
