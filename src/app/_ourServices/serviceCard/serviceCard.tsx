'use client'
import React, { useState } from 'react';
import styles from './serviceCard.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import { ServiceMenuPanel } from './serviceMenuPanel';

interface ServiceCardPropsType {
    name: string
    number: string
    img: string
    side: 'left' | 'right';
    menuLinks: { label: string; href: string }[];
}

export const ServiceCard = ({name, number, img, side, menuLinks}:ServiceCardPropsType) => {
    const [hovered, setHovered] = useState(false);
    const handleEnter = () => setHovered(true);
    const handleLeave = () => setHovered(false);

    return (
        <div
            className={styles.card + (hovered ? ' ' + styles.active : '')}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            style={{zIndex: hovered ? 10 : undefined, position: 'relative'}}
        >
            <div className={styles.number}>
                <p>{number}</p>
            </div>
            <Image
                src={img}
                layout={'fill'}
                objectFit={'cover'}
                alt={`${img}`}
                className={styles.img}
            />
            <div className={styles.name}>
                <Htag tag={'h3accord'}>{name}</Htag>
            </div>
            {/*{hovered && menuLinks.length && (
                <ServiceMenuPanel
                    links={menuLinks}
                    side={side}
                    onMouseEnter={handleEnter}
                    onMouseLeave={handleLeave}
                />
            )}*/}
        </div>
    );
};
