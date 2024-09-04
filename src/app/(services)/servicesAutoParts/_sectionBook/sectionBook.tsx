'use client'
import React from 'react';
import styles from './sectionBook.module.sass'
import HTMLFlipBook from 'react-pageflip';

export const SectionBook = () => {
    return (
        <>
            <HTMLFlipBook
                className={styles.main}
                width={300}
                height={500}
                style={{}}
                autoSize={true} startPage={0} size={'fixed'} minWidth={0} maxWidth={0}
                minHeight={0} maxHeight={0} drawShadow={true} flippingTime={1000} usePortrait={true} startZIndex={0}
                maxShadowOpacity={1} showCover={false} mobileScrollSupport={true} clickEventForward={true}
                useMouseEvents={true} swipeDistance={30} showPageCorners={false} disableFlipByClick={false}
            >
              <div className={styles.page}>Page 1</div>
              <div className={styles.page}>Page 2</div>
              <div className={styles.page}>Page 3</div>
              <div className={styles.page}>Page 4</div>
            </HTMLFlipBook>
        </>

    );
};

