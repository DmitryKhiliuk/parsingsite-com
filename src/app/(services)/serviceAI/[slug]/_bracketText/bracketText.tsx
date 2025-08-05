import styles from "./bracketText.module.sass";
import Image from "next/image";
import React from "react";

export const BracketText = ({data}: {data: string}) => {
    return (
        <div className={styles.main}>
            <div className={styles.pic}>
                <Image
                    src={'/ai_pic/cards_pic/Capa_1.png'}
                    alt="client"
                    width={30}
                    height={30}
                    className={styles.img}
                    quality={100}
                />
            </div>
            <div className={styles.text}>
                {data}
            </div>
        </div>
    );
};

