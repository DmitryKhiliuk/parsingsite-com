'use client'
import React, {useRef} from 'react';
import Slider from "react-slick";
import styles from './sliderArticle.module.sass';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import {Image as PrimeImage} from 'primereact/image';
import PageDown from "../../../../../../public/sliderIcons/pageDown.svg";
import PageUp from "../../../../../../public/sliderIcons/pageUp.svg";

export const SliderArticle = ({data}: { data: string[] }) => {
    const sliderRef = useRef<Slider>(null);

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: false,
        speed: 500,
        centerMode: true,
        cssEase: "linear",
        className: styles.slider,
        variableWidth: true,
        adaptiveHeight: true,
        responsive: [
            {
                breakpoint: 400,
                settings: {
                    centerMode: false,
                    variableWidth: false,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                }
            }
        ]
    };

    // Функция перехода к следующему слайду
    const next = () => {
        sliderRef.current?.slickNext();
    };

    // Функция перехода к предыдущему слайду
    const previous = () => {
        sliderRef.current?.slickPrev();
    };

    return (
        // Основной контейнер слайдера
        <div className={styles.main}>
            {/* Компонент слайдера с настройками */}
            <Slider {...settings} ref={sliderRef}>
                {/* Перебор и отображение слайдов */}
                {data.map((item, index) => (
                    <div key={index} className={styles.slide}>
                        <div className={styles.imageContainer}>
                            {/* Картинка с предпросмотром через PrimeImage */}
                            <PrimeImage src={item} alt={`Slide ${index}`} preview
                                        height={window.innerWidth >= 500 ? '325' : '250'}>
                                <Image
                                    src={item}
                                    alt={`Slide ${index}`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
                                    style={{
                                        objectFit: 'cover',
                                    }}
                                    quality={100}
                                    //priority
                                />
                            </PrimeImage>
                        </div>
                    </div>
                ))}
            </Slider>
            {/* Кнопки управления слайдером */}
            <div className={styles.buttonsTitle}>
                <PageDown onClick={previous} />
                <PageUp onClick={next} />
            </div>
        </div>
    );
};
