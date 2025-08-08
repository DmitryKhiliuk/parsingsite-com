'use client'
import React, {useEffect, useRef, useState} from 'react';
import styles from './slider.module.sass'
import {Htag} from "@/components/Htag";
import cn from "classnames";
import 'animate.css';
import {SliderItem} from "@/app/_mainSection/slider/sliderItem/sliderItem";
import Image from "next/image";
import PageDown from '../../../../public/sliderIcons/pageDown.svg'
import PageUp from '../../../../public/sliderIcons/pageUp.svg'
import Link from "next/link";
import {PRICE} from "@/const/routes";
import {any} from "prop-types";

interface SliderPropsType {
    data: any
}

const Slider = ({data}: SliderPropsType) => {

    const [count, setCount] = useState(0)
    const [but, setBut] = useState(false)

    const url1 =( Object.values(data)[0] as { [keyof: string]: any }).image
    const url24 =( Object.values(data)[1] as { [keyof: string]: any }).image
    const url3 =( Object.values(data)[2] as { [keyof: string]: any }).image

    const imgSlide1 = <Image
        src={url1}
        layout={'fill'}
        alt="slide1"
        className={styles.imgSlide}
    />
    const imgSlide24 = <Image
        src={url24}
        layout={'fill'}
        alt="slide2_4"
        className={styles.imgSlide}
    />
    const imgSlide3 = <Image
        src={url3}
        layout={'fill'}
        alt="slide3"
        className={styles.imgSlide}
    />

    let timeout: any = useRef(null)

    const start = () => {
        clearTimeout(timeout!);
        timeout = setTimeout(addTimer, count===0 || count === 2 || count === 4 || count === 6 ? 3000 : 1);
        return () => clearTimeout(timeout!);
    }

    const prevPage = () => {
        clearTimeout(timeout!)
        setBut(true)
        if (count === 0 || count === 1) {
            setCount(6)
        }
        if (count === 2 || count === 3) {
            setCount(0)
        }
        if (count === 4 || count === 5) {
            setCount(2)
        }
        if (count === 6 || count === 7) {
            setCount(4)
        }
    }



    const nextPage = () => {
        clearTimeout(timeout!)
        setBut(true)
        if (count === 0 || count === 1) {
            setCount(2)
        }
        if (count === 2 || count === 3) {
            setCount(4)
        }
        if (count === 4 || count === 5) {
            setCount(6)
        }
        if (count === 6 || count === 7) {
            setCount(0)
        }

    }


    const stop = () => {
       clearTimeout(timeout!);
    }

    const addTimer = () => {
        if (count <= 6) {
            setCount(count + 1);
        }
        if (count === 7) {
            setCount(0);
        }
    }
    const overHandler = () => {
        stop()
    }

    const outHandler = () => {
        setBut(false)
        start()
    }


    useEffect(() => {
        !but && start()
    }, [count]);

    const setImage = () => {
        if (count === 0) {
            return <div className={'animate__animated animate__fadeIn'}>{imgSlide1}</div>
        }
        if (count === 1) {
            return <div></div>
        }
        if (count === 2) {
            return <div className={'animate__animated animate__fadeIn'}>{imgSlide24}</div>
        }
        if (count === 3) {
            return <div></div>
        }
        if (count === 4) {
            return <div className={'animate__animated animate__fadeIn'}>{imgSlide3}</div>
        }
        if (count === 5) {
            return <div></div>
        }
        if (count === 6) {
            return <div className={'animate__animated animate__fadeIn'}>{imgSlide24}</div>
        }
        if (count === 7) {
            return <div></div>
        }
    }

    const slideImage = setImage()


    const setBody = () => {
        if (count === 0) {
            return <SliderItem count={count} slide={0} data={data.item_1}/>
        }
        if (count === 1) {
            return <div></div>
        }
        if (count === 2) {
            return <SliderItem count={count} slide={1} data={data.item_2}/>
        }
        if (count === 3) {
            return <div></div>
        }
        if (count === 4) {
            return <SliderItem count={count} slide={2} data={data.item_3}/>
        }
        if (count === 5) {
            return <div></div>
        }
        if (count === 6) {
            return <SliderItem count={count} slide={3} data={data.item_4}/>
        }
        if (count === 7) {
            return <div></div>
        }

    }
    const body = setBody()

    const arrow = <Image
        src="/sliderIcons/vector.svg"
        width={35}
        height={35}
        alt="arrow"
    />

    const isSlide = () => {
        if(count === 0 || count === 1) {
            return 1
        }
        if(count === 2 || count === 3) {
            return 2
        }
        if(count === 4 || count === 5) {
            return 3
        }
        if(count === 6 || count === 7) {
            return 4
        }
    }

    const slide = isSlide()

    return (
        <div className={cn(styles.slider, (count === 0 || count === 4) && styles.sliderDark)} onMouseEnter={overHandler}
             onMouseLeave={outHandler}>
            <div className={styles.topDecor}><Htag tag={'link'}>{`${slide}/4`}</Htag></div>
            <div className={styles.topDecorSm}></div>
            <div className={styles.leftSection}>
                <div className={styles.text}>
                    {body}
                </div>
                <div className={styles.symbols}>
                    <Link href={PRICE}><div className={styles.price}>
                       <p className={styles.link}>УЗНАТЬ ЦЕНЫ</p>
                        {arrow}
                    </div></Link>
                    <div className={styles.pages}>
                        <PageDown className={cn(styles.arrow, (count === 2 || count === 6) && styles.arrowWhite)}
                                  onClick={prevPage}/>
                        <PageUp className={cn(styles.arrow, (count === 2 || count === 6) && styles.arrowWhite)}
                                onClick={nextPage}/>
                    </div>
                </div>
            </div>
            <div className={styles.rightSection}>
                <div className={cn(styles.image,)}>
                    {slideImage}
                </div>
            </div>
            <div className={styles.bottomDecor}></div>
        </div>
    );
};
export default Slider
