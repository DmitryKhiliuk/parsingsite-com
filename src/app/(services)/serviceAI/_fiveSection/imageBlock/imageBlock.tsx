import styles from "./imageBlock.module.sass";
import Image from "next/image";
import React from "react";

type PropsType = {
    url: string
}

export const ImageBlock = ({url}: PropsType) => {
    return (
        <div className={styles.picture}>
            <Image
                src={url}
                alt="img"
                className={styles.img}
                width={450}
                height={300}
                quality={100}
                style={{borderRadius: 16, objectFit: 'contain'}}
            />
        </div>
    );
};
