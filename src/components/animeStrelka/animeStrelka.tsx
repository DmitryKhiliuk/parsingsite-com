'use client'
import styles from './animeStrelka.module.sass';
import React from 'react';

export const AnimeStrelka = () => {
    return (
        <button type="button" className={styles.button}>
            <p className={styles.button__text}>
                {['A','W','E','S','O','M','E',' ','C','S','S',' ','B','U','T','T','O','N'].map((char, i) => (
                    <span key={i} style={{ '--index': i } as React.CSSProperties}>{char}</span>
                ))}
            </p>
            <div className={styles.button__circle}>
                <svg
                    viewBox="0 0 14 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={styles.button__icon}
                    width="14"
                >
                    <path
                        d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                        fill="currentColor"
                    />
                </svg>
                <svg
                    viewBox="0 0 14 15"
                    fill="none"
                    width="14"
                    xmlns="http://www.w3.org/2000/svg"
                    className={[
                        styles.button__icon,
                        styles['button__icon--copy']
                    ].join(' ')}
                >
                    <path
                        d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
                        fill="currentColor"
                    />
                </svg>
            </div>
        </button>
    );
};
