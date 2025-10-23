import styles from './sixSection.module.sass';
import {Htag} from "@/components/Htag";
import Image from "next/image";
import React from "react";
import {ModalForForm} from "@/components/modalForForm";

type PropsType = {
    dataSource: any;
}

// Компонент SixSection отвечает за вывод секции с карточками преимуществ AI
export const SixSection = ({dataSource}: PropsType) => {
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                {/* Заголовок секции */}
                <div className={styles.title}><Htag tag={'h3'}>{dataSource.title}</Htag></div>
                <div className={styles.cards}>
                    {/* Выводим карточки преимуществ AI */}
                    {Object.values(dataSource.cards).map((card: any, index: number) => <div className={styles.card} key={index}>
                        <div className={styles.pic}>
                            {/* Картинка карточки */}
                            <Image
                                src={card.img}
                                alt="img"
                                fill={true}
                                className={styles.img}
                                quality={100}
                                style={{borderRadius: 16, objectFit: 'contain'}}
                            />
                        </div>
                        {/* Заголовок карточки */}
                        <div className={styles.cardTitle}><Htag tag={'h7'}>{card.title}</Htag></div>
                        <div className={styles.cardList}>
                            {/* Список преимуществ/опций карточки */}
                            {Object.values(card.list).map((item: any, i: number) => <div key={i} className={styles.cardItem}>
                                <div className={styles.point}></div>
                                <div className={styles.text}>{item}</div>
                            </div>)}
                        </div>
                        {/* Кнопка заказа услуги */}
                        {/*<div className={styles.link}><Htag tag={'link'}>Заказать услугу</Htag></div>*/}
                        <div style={{height: 40}}></div>
                        <ModalForForm
                                    type={'modal-form'}
                                    header={'Введите свой номер и в течение 15 минут наш менеджер вам перезвонит'}
                                    tag={'ИИ'}
                                    buttonProps={
                                        {
                                            apperance: 'primary',
                                            size: 'small',
                                            type: 'button',
                                            children: <Htag tag={'link'}>Заказать услугу</Htag>
                                        }
                                    }/>
                    </div>)}
                </div>
            </div>
        </div>
    );
};
