'use client'
import React, {useRef} from 'react';
import styles from './sectionBook.module.sass'
import HTMLFlipBook from 'react-pageflip';
import {Htag} from "@/components/Htag";
import PageDown from "../../../../../public/sliderIcons/pageUp.svg";
import PageUp from "../../../../../public/sliderIcons/pageDown.svg";
import {CarouselComponent} from "@/components/carouselComponent";
import {Divider} from "primereact/divider";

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

    const dataPages = Object.values(data.book)

    const previous = () => {
        if (bookRef.current) {
            bookRef.current.pageFlip().flipPrev();
        }
    }

    const next = () => {
        if (bookRef.current) {
            bookRef.current.pageFlip().flipNext();
        }
    }



    const getWidth = () => {
        if (typeof window !== "undefined" && window.innerWidth <= 625 && window.innerWidth > 400) {
            return window.innerWidth - 50
        }
        if (typeof window !== "undefined" && window.innerWidth <= 400 && typeof window !== "undefined") {
            return 375
        }
        return 600
    }

    const width = getWidth()
    console.log(data)
    return (
        <div className={styles.main}>
            <div className={styles.container}>

                <div className={styles.title}><Htag tag={'h2'}>{data.book_title}</Htag></div>
                <div className={styles.buttonsPage}>
                    <PageUp onClick={previous}/>
                    <PageDown onClick={next}/>
                </div>
                <HTMLFlipBook
                    ref={bookRef}
                    className={styles.book}
                    width={width}
                    height={700}
                    style={{}}
                    autoSize={true} startPage={0} size={'fixed'} minWidth={0} maxWidth={0}
                    minHeight={0} maxHeight={0} drawShadow={true} flippingTime={1000} usePortrait={true} startZIndex={0}
                    maxShadowOpacity={1} showCover={false} mobileScrollSupport={true} clickEventForward={true}
                    useMouseEvents={true} swipeDistance={30} showPageCorners={false} disableFlipByClick={false}
                >
                    {dataPages.map((el: any, index) => {
                        return <div key={index} className={styles.page}>
                            <div className={styles.pageTitle}><Htag tag={'h6'}>{el.title}</Htag></div>
                            <div className={styles.icon}>
                                {(index !== 0 && index !== dataPages.length - 1) && <span className={index % 2 ? 'pi pi-refresh' : 'pi pi-replay'}
                                      style={{
                                          position: "absolute",
                                          top: 10,
                                          left: index % 2 ? 'initial' : 20,
                                          right: index % 2 ? 20 : 'initial'
                                      }}/>}
                            </div>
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
            </div>
        </div>

    );
};

