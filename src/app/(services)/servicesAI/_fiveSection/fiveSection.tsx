import styles from './fiveSection.module.sass'
import {ImageBlock} from "@/app/(services)/servicesAI/_fiveSection/imageBlock";
import {data} from "yandex-maps";
import Image from "next/image";
import React from "react";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import Phone from "../../../../../public/icons/phoneIcon.svg";
import {ModalWrapper} from "@/components/modalWrapper";
import cn from "classnames";


type PropsType = {
    dataSource: any
}


export const FiveSection = ({dataSource}: PropsType) => {



    return (
        <section className={styles.main}>
            <div className={styles.container}>

                <div className={styles.block_list} >
                    {Object.values(dataSource).map((block: any, index) => {
                        return <div className={cn(styles.block, block.orient_text === 'right' && styles.orient)} key={index} >
                            <div className={styles.text_content}>
                                <div className={styles.step}>{block.step}</div>
                                <div className={styles.title}>{block.title}</div>
                                <div className={styles.content}>
                                    {Object.values(block.content).map((list: any, ind) => {
                                        return <div key={ind} className={styles.lists}>
                                            <div className={styles.lists_title}>{list.title}</div>
                                            <div className={styles.list}>
                                                <div className={styles.items}>
                                                    {Object.values(list.list).map((item: any, i) => {
                                                        return <div className={styles.list_item} key={i}>
                                                            {!item.img ?
                                                                <div
                                                                    className={styles.list_number}>{i + 1 + '.'}</div> :

                                                                <div className={styles.icon_block}>
                                                                    <div className={styles.icon}>
                                                                        <Image
                                                                            src={item.img}
                                                                            fill={true}
                                                                            alt="about"
                                                                            className={styles.img}
                                                                            quality={100}
                                                                        />
                                                                    </div>
                                                                </div>}
                                                            <div className={styles.list_cont}>
                                                                <div className={styles.list_title}>{item.title}</div>
                                                                <div
                                                                    className={styles.list_desc}>{item.description}</div>
                                                            </div>
                                                        </div>
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    })}
                                </div>
                                {block.total && <div className={styles.total}>
                                    {/* Итоговая сумма/результат блока */}
                                    <span className={styles.pref}>Итог: </span>
                                    {block.total}
                                </div>}
                                <div className={styles.price}>
                                    {/* Блок с ценой и сроком выполнения */}
                                    <div>
                                        От <span className={styles.price_numb}>{block.price} РУБ</span> /
                                        от {block.term} дней
                                    </div>
                                </div>
                                <div className={styles.text}>
                                    {/* Призыв к действию */}
                                    <Htag tag={'link'}>Закажите прямой СЕЙЧАС!</Htag>
                                </div>
                                <div className={styles.buttons}>
                                    {/* Кнопка для звонка */}
                                    <Link href={'tel:+7(989)190-27-19'} className={styles.button}>
                                        <ButtonComponent apperance={'primary'} size={'large'} type={'button'}>
                                            <div className={styles.buttonBox}>
                                                <Phone className={styles.icon}/>
                                                <Htag
                                                    tag={'link'}>+7(989)190-27-19
                                                </Htag>
                                            </div>
                                        </ButtonComponent>
                                    </Link>
                                    {/* Кнопка для открытия модального окна */}
                                    <ModalWrapper title={'Написать нам'} apperance={'primary'} typeLink={'link'}/>
                                </div>
                            </div>
                            {/* Блок с изображением, если оно есть */}
                            <ImageBlock url={block.picture}/>
                        </div>

                    })}

                </div>
            </div>
        </section>
    );
};
