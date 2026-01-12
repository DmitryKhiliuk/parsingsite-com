'use client'
import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import styles from './exampleWidget.module.sass';

interface ExampleWidgetProps {
    data: string[];
}

export const ExampleWidget = ({data}: ExampleWidgetProps) => {

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: false,
        fade: true,
    };

    const parseHtml = (html: string) => {
        // Заменяем <span>text</span> на жирный текст с цветом
        return html.replace(/<span>(.*?)<\/span>/g, '<strong class="highlight">$1</strong>');
    };

    return (
        <div className={styles.widget}>
            <Slider {...settings}>
                {data.map((item, index) => (
                    <div key={index} className={styles.slide}>
                        <div
                            className={styles.content}
                            dangerouslySetInnerHTML={{__html: parseHtml(item)}}
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
};

