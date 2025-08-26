import React from 'react';
import styles from './artCard.module.sass'
import {Htag} from "@/components/Htag";
import Image from "next/image";
import cn from "classnames";

// Тип пропсов для компонента карточки
interface ArtCardPropsType {
    id: string
    url: string
    title: string
    description: string
    type: 'about' | 'pars' | 'monit'
}

export const ArtCard = ({id, url, description, title, type}:ArtCardPropsType) => {
    return (
        // Основной контейнер карточки
        <div className={cn(styles.main, type === 'pars' && styles.mainPars)}>
            {/* Идентификатор карточки */}
            <p className={styles.id}>{id}</p>
            <div className={styles.url}>
                {/* Картинка карточки */}
                <Image
                    src={url}
                    fill={true}
                    alt="about"
                    className={styles.img}
                    quality={100}
                />
            </div>
            {/* Заголовок карточки */}
            <div className={styles.title}><Htag tag={'h3accord'}>{title}</Htag></div>
            {/* Описание карточки (разный стиль для типа monit) */}
            <div className={styles.description}>{type==='monit' ? <Htag tag={'h7'}>{description}</Htag> : description}</div>
        </div>
    );
};
