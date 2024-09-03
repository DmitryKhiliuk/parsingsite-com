import React from 'react';
import styles from './sectionMain.module.sass'


export const SectionMain = () => {
    return (
        <section className={styles.main}>
            <video autoPlay muted loop className={styles.video}>
                <source src="/_next-video/back_video.mp4" type="video/mp4"/>
            </video>
        </section>
    );
};

