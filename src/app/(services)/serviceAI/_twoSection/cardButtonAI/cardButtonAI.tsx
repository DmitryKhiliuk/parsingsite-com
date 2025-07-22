import styles from './cardButtonAI.module.sass'
import {AnimeStrelka} from "@/components/animeStrelka";
import Image from "next/image";
import React from "react";

export const CardButtonAi = () => {
    return (
        <div className={styles.card}>
            <div className={styles.top_block}>
                <div className={styles.icon_block}>
                    <div className={styles.icon}>
                        <Image
                            src={'/ai_pic/cards_pic/1.svg'}
                            fill={true}
                            alt="about"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
                <AnimeStrelka/>
            </div>
        </div>
    );
};

