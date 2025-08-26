'use client'
import React, {useRef} from 'react';
import styles from './sectionBook.module.sass'
import HTMLFlipBook from 'react-pageflip';
import {Htag} from "@/components/Htag";
import PageDown from "../../../../../public/sliderIcons/pageUp.svg";
import PageUp from "../../../../../public/sliderIcons/pageDown.svg";
import {Divider} from "primereact/divider";

interface SectionBookType {
    data: any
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
    return (
        <div className={styles.main}>
            <div className={styles.container}>

                <div className={styles.title}><Htag tag={'h2'}>{data.book_title}</Htag></div>
                <div className={styles.buttonsPage}>
                    <PageUp onClick={previous}/>
                    <PageDown onClick={next}/>
                </div>
                {/* Компонент книги с перелистыванием страниц */}
                <HTMLFlipBook
                    ref={bookRef}
                    className={styles.book}
                    width={width}
                    height={700}
                    style={{}}
                    autoSize={true} startPage={0} size={'fixed'} minWidth={0} maxWidth={0}
                    minHeight={0} maxHeight={0} drawShadow={true} flippingTime={1000} usePortrait={true} startZIndex={0}
                    maxShadowOpacity={1} showCover={false} mobileScrollSupport={true} clickEventForward={true}
                    useMouseEvents={typeof window !== "undefined" && window.innerWidth > 762} swipeDistance={30} showPageCorners={false} disableFlipByClick={false}
                >
                    {/* Перебор страниц книги */}
                    {dataPages.map((el: any, index) => {
                        return <div key={index} className={styles.page}>
                            {/* Заголовок страницы */}
                            <div className={styles.pageTitle}><Htag tag={'h6'}>{el.title}</Htag></div>
                            <div className={styles.icon}>
                                {/* Иконка для страниц, кроме первой и последней */}
                                {(index !== 0 && index !== dataPages.length - 1) && <span className={index % 2 ? 'pi pi-refresh' : 'pi pi-replay'}
                                      style={{
                                          position: "absolute",
                                          top: 10,
                                          left: index % 2 ? 'initial' : 20,
                                          right: index % 2 ? 20 : 'initial'
                                      }}/>}
                            </div>
                            {/* Список элементов на странице */}
                            {Object.values(el.list).map((item: any, index) => {
                                if (Object.values(el.list)[index]) {
                                    return <div key={index} className={styles.subBlock}>
                                        {/* Текст элемента */}
                                        <div key={index} className={styles.text}>
                                        {item}
                                        </div>
                                        {/* Разделитель между элементами */}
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
