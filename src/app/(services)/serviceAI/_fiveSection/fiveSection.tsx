import styles from './fiveSection.module.sass'
import {ImageBlock} from "@/app/(services)/serviceAI/_fiveSection/imageBlock";
import {data} from "yandex-maps";
import Image from "next/image";
import React from "react";
import {Htag} from "@/components/Htag";
import Link from "next/link";
import {ButtonComponent} from "@/components/button";
import Phone from "../../../../../public/icons/phoneIcon.svg";
import {ModalWrapper} from "@/components/modalWrapper";


type PropsType = {
    dataSource: any
}


export const FiveSection = ({dataSource}: PropsType) => {


    console.log(dataSource)


    return (
        <section className={styles.main}>
            <div className={styles.container}>
                {/* <div className={styles.block_1}>

                    <ImageBlock url={'/ai_pic/five_block/sec_5_img_1.png'}/>
                </div>
                <div className={styles.block_2}></div>
                <div className={styles.block_3}></div>*/}
                {
                    Object.values(dataSource).map((el: any, index) => <div key={index} className={styles.block}>
                        <div className={styles.step}><Htag tag={'link'}>{el.step}</Htag></div>
                        <div className={styles.title}>{el.title}</div>
                        <div className={styles.numb_list}>
                            {Object.values(el.list).map((item: any, i: number) => {
                            return <div key={i} className={styles.numb_item}>
                                <div className={styles.number}>{i + 1 + '.'}</div>
                                <div className={styles.cont}>
                                    <div className={styles.title}>{item.title}</div>
                                    <div className={styles.desc}>{item.description}</div>
                                </div>
                            </div>
                        })}
                        </div>
                        <div>Подходит для</div>
                        {Object.values(el.features).map((item: any, i: number) => {
                            return <div key={i}>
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
                                </div>
                                <div>{item.text}</div>
                            </div>
                        })}
                        <div className={styles.price}>
                            <div>
                                От <span className={styles.price_numb}>{el.price} РУБ</span> / от {el.term} дней
                            </div>
                        </div>
                        <div className={styles.text}>
                            <Htag tag={'link'}>Закажите прямой СЕЙЧАС!</Htag>
                        </div>
                        <div className={styles.buttons}>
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
                            <ModalWrapper title={'Написать нам'} apperance={'primary'} typeLink={'link'}/>
                        </div>
                    </div>)
                }

            </div>
        </section>
    );
};

