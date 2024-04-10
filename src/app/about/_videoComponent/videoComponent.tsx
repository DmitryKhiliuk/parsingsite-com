'use client'
import React, {useRef, useState} from 'react';
import Image from "next/image";
import styles from './videoComponents.module.sass'


const play = <Image
    src="/play.svg"
    fill={true}
    //width={147}
    //height={147}
    alt="play"
    className={styles.img}
/>

export const VideoComponent = () => {

    const [isPaused, setIsPaused] = useState(false)
    const videoRef = useRef<HTMLVideoElement>(null)
    const hide = videoRef.current&&videoRef.current.controls
    console.log(hide)
    const togglePlayPause = () => {
        const video = videoRef.current
        if (video) {
            setIsPaused(!video.paused)
            video.paused ? video.play() : video.pause()
        }
    }

    return (
        <div className={styles.main}>
           {/* <div role={'button'} style={{cursor: 'pointer'}} className={styles.videoButton} onClick={togglePlayPause}>
                <div className={styles.playIcon}>{play}</div>
            </div>*/}

                <video className={styles.video} ref={videoRef} controls playsInline poster={'/_next-video/preview.jpg'}>
                    <source src="/_next-video/video.mp4" type="video/mp4"/>
                </video>

        </div>
    );
};

