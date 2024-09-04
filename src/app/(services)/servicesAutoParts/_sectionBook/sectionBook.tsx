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
            >
              <div className={styles.page}>Page 1</div>
              <div className={styles.page}>Page 2</div>
              <div className={styles.page}>Page 3</div>
              <div className={styles.page}>Page 4</div>
            </HTMLFlipBook>
        </>

    );
};

