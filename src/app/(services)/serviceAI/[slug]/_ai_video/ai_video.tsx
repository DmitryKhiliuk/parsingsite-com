'use client'
import React, { useRef, useState } from "react";

export const AiVideo = ({url}: {url: string}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showControls, setShowControls] = useState(false);

    const togglePlay = () => {
        if (!videoRef.current) return;

        if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
        } else {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    return (
        <div
            style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
            onMouseEnter={() => setShowControls(true)}
            onMouseLeave={() => setShowControls(false)}
        >
            {/* Видео */}
            <video
                loop
                ref={videoRef}
                playsInline
                controls={showControls && isPlaying} // Показываем контролы только при ховере и воспроизведении
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            >
                <source src={url} type="video/mp4"/>
            </video>

            {/* Кнопка по центру (только если видео на паузе) */}
            {!isPlaying && (
                <button
                    onClick={togglePlay}
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: 'rgba(96, 220, 0, .8)',
                        color: '#000',
                        border: 'none',
                        borderRadius: '50%',
                        width: '70px',
                        height: '70px',
                        fontSize: '28px',
                        cursor: 'pointer'
                    }}
                >
                    ►
                </button>
            )}
        </div>
    );
};




