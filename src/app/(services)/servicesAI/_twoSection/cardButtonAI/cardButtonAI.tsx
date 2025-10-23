import styles from './cardButtonAI.module.sass'
import Image from "next/image";
import React from "react";
import {Htag} from "@/components/Htag";

type CardButtonAiProps = {
    title: string;
    icon: string;
}

export const CardButtonAi = ({title, icon}: CardButtonAiProps) => {
    return (
        <div className={styles.card}>
            <div className={styles.top_block}>
                <div className={styles.icon_block}>
                    <div className={styles.icon}>
                        <Image
                            src={icon}
                            fill={true}
                            alt="about"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
                {/*стрелка*/}
                <div className={styles.button}>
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
                </div>
            </div>
            <Htag tag={'h7'}>{title}</Htag>
        </div>
    );
};

