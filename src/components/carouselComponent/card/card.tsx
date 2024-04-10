import React, {useState} from 'react';
import styles from './card.module.sass'
import Image from "next/image";
import {ModalForm} from "@/components/forms/modalForm";
import {Modal} from "@/components/modal";
import {Htag} from "@/components/Htag";
import cn from "classnames";

interface CardPropsType {
    img: string
    title: string
    desc: string
}

export const Card = ({img, title, desc}: CardPropsType) => {



    return (
        <div className={styles.main} >
            <div className={cn(styles.card, (!title || !desc) && styles.onlyCard)}>
                <Image
                    src={img}
                    fill={true}
                    //width={450}
                    //height={450}
                    objectFit={'contain'}
                    alt="srvice1"
                    className={styles.img}
                    quality={100}
                />

            </div>
            <div className={styles.text}>
                <Htag tag={'h6'}>{title}</Htag>
                <p>{desc}</p>
            </div>
        </div>
    );
};

