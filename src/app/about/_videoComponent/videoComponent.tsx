'use client'
import React, {useRef} from 'react';
import styles from './videoComponents.module.sass'


export const VideoComponent = () => {

    const videoRef = useRef<HTMLVideoElement>(null)

    const onClickHandler = () => {
        videoRef.current?.paused ? videoRef.current?.play() : videoRef.current?.pause()
    }

    return (
        <div className={styles.main} >
            <div className={styles.but} onClick={onClickHandler}></div>
            <video loop muted className={styles.video} ref={videoRef} controls playsInline
                   poster={'/_next-video/preview.jpg'} >
                <source src="/_next-video/video.mp4" type="video/mp4"/>
            </video>

        </div>
    );
};

