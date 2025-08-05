import styles from "./bracketText.module.sass";
import Image from "next/image";
import React from "react";

export const BracketText = () => {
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
                Трёх камерные. В трёх камерном холодильнике три камеры. Это стандартная холодильная, морозильная для глубокой заморозки, а также третья универсальная холодильная или специальная с зоной свежести для хранения овощей/ягод/фруктов при температурах, приближенных к нулю.
            </div>
        </div>
    );
};

