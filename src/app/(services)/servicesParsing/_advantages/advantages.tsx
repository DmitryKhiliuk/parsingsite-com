import React, {useRef} from 'react';
import styles from './advantages.module.sass'
import {Htag} from "@/components/Htag";
import {parserService} from "@/data/parserService";
import {InfoCard} from "@/components/infoCard";
import Image from "next/image";
import Link from "next/link";
import {MobileCarousel} from "@/components/mobileCarousel";
import Slider from "react-slick";
import PageDown from "../../../../../public/sliderIcons/pageDown.svg";
import PageUp from "../../../../../public/sliderIcons/pageUp.svg";
import {CarouselComponent} from "@/components/carouselComponent";

// Тип пропсов для компонента секции преимуществ
interface AdvantagesInterface {
    data: any
}

export const Advantages = ({data}: AdvantagesInterface) => {
    return (
        // Основная секция преимуществ парсинга
        <section className={styles.advantages}>
            {/* Заголовок секции */}
            <div className={styles.advantagesTitle}><Htag tag={'h2'}>{data.title}</Htag></div>
            {/* Список карточек преимуществ */}
            <div className={styles.cards}>
                {Object.values(data.items).map((el: any, index) => {
                    return <InfoCard key={el.id} id={el.id}
                                     image={<Image
                                         src={parserService[index].src}
                                         width={40}
                                         height={40}
                                         alt={el.title}
                                     />}
                                     title={el.title}
                                     text={el.text}
                                     type={'service'}/>
                })}
                {/* Последняя карточка с призывом к действию */}
                <div className={styles.lastCard}>
                    <div className={styles.lastCardTitle}><Htag tag={'h7'}>Заказать парсер сайтов</Htag></div>
                    <div className={styles.lastCardText}>Купить парсер сайтов онлайн в интернете можно у нас через форму
                        обратной связи или по телефону
                    </div>
                    <div className={styles.lastCardButton}><Link href={'#'}><Htag tag={'link'}>Написать
                        нам</Htag></Link></div>
                </div>
            </div>
            {/* Слайдер с карточками преимуществ для мобильных устройств */}
            <div className={styles.slider}>
                <CarouselComponent data={Object.values(data.items)} comp={'infoCard'} title={'Преимущества парсинга'}/>
            </div>
        </section>
    );
};
