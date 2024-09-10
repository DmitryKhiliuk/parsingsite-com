'use client'
import React, {useRef} from 'react';
import styles from './sectionBook.module.sass'
import HTMLFlipBook from 'react-pageflip';
import {Htag} from "@/components/Htag";
import PageDown from "../../../../../public/sliderIcons/pageUp.svg";
import PageUp from "../../../../../public/sliderIcons/pageDown.svg";
import {CarouselComponent} from "@/components/carouselComponent";
import {Divider} from "primereact/divider";
import {log} from "node:util";

interface SectionBookType {
    data: any
}


const getPage = (page: number) => {
    return <div className={styles.page}>
        <div className={styles.pageTitle}><Htag tag={'h6'}>{`TitlePage${page}`}</Htag></div>
        <div className={styles.subBlock}>
            <Divider/>
            <div className={styles.text}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Distinctio id itaque placeat quae voluptatum!
                Autem consequatur corporis, deserunt dolores ea earum eius eum hic in ipsa nemo officiis omnis sunt?
            </div>
        </div>
        <div className={styles.subBlock}>
            <Divider/>
            <div className={styles.text}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Distinctio id itaque placeat quae voluptatum!
                Autem consequatur corporis, deserunt dolores ea earum eius eum hic in ipsa nemo officiis omnis sunt?
            </div>
        </div>
        <div className={styles.subBlock}>
           <Divider/>
            <div className={styles.text}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Distinctio id itaque placeat quae voluptatum!
                Autem consequatur corporis, deserunt dolores ea earum eius eum hic in ipsa nemo officiis omnis sunt?
            </div>
        </div>
    </div>
}

export const SectionBook = ({data}: SectionBookType) => {

    const bookRef = useRef<any>(null)

    const dataPages = Object.values(data)

    const previous = () => {
        if (bookRef.current) {
            console.log(bookRef)
            bookRef.current.pageFlip().flipPrev();
        }
    }

    const next = () => {
        if (bookRef.current) {
            bookRef.current.pageFlip().flipNext();
        }
    }

    return (
        <div className={styles.main}>
            <div className={styles.container}>

                <div className={styles.title}><Htag tag={'h2'}>Заголовок второго блока</Htag></div>
                <HTMLFlipBook
                    ref={bookRef}
                    className={styles.book}
                    width={600}
                    height={700}
                    style={{}}
                    autoSize={true} startPage={0} size={'fixed'} minWidth={0} maxWidth={0}
                    minHeight={0} maxHeight={0} drawShadow={true} flippingTime={1000} usePortrait={true} startZIndex={0}
                    maxShadowOpacity={1} showCover={false} mobileScrollSupport={true} clickEventForward={true}
                    useMouseEvents={true} swipeDistance={30} showPageCorners={false} disableFlipByClick={false}
                >
                    {dataPages.map((el: any, index) => {
                        console.log(el.list)
                        return <div key={index} className={styles.page}>
                            <div className={styles.pageTitle}><Htag tag={'h6'}>{el.title}</Htag></div>
                            {Object.values(el.list).map((item: any, index) => {
                                if (Object.values(el.list)[index]) {
                                    return <div key={index} className={styles.subBlock}>
                                    <div key={index} className={styles.text}>
                                        {item}
                                    </div>
                                    <Divider/>
                                </div>
                                }
                            })}
                        </div>
                    })}
                        </HTMLFlipBook>
                        <div className={styles.buttonsPage}>
                    <PageUp onClick={previous}/>
                    <PageDown onClick={next}/>
                </div>
            </div>
        </div>

    );
};

