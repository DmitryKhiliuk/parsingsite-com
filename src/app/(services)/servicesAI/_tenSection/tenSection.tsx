import React from "react";
import styles from "./tenSection.module.sass";
import Image from "next/image";
import { Htag } from "@/components/Htag";
import Link from "next/link";
import { ButtonComponent } from "@/components/button";
import Phone from "../../../../../public/icons/phoneIcon.svg";
import { ModalWrapper } from "@/components/modalWrapper";

type PropsType = {
    dataSource: any;
    place: string;
};

// Компонент TenSection отвечает за вывод финального блока секции AI
export const TenSection = ({ dataSource, place }: PropsType) => {
    return (
        // Основной контейнер секции
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftBlock}>
                        {/* Заголовок секции */}
                        <div className={styles.title}>
                            <Htag tag={"h2"}>{dataSource.title}</Htag>
                        </div>
                        {/* Список преимуществ/опций */}
                        <div className={styles.list}>
                            {Object.values(dataSource.list).map(
                                (item: any, index: number) => (
                                    <div className={styles.item} key={index}>
                                        <div className={styles.point}></div>
                                        <div className={styles.text}>
                                            {item}
                                        </div>
                                    </div>
                                ),
                            )}
                        </div>
                        <div className={styles.buttons}>
                            {/* Кнопка для звонка */}
                            <Link
                                href={"tel:+7(989)190-27-19"}
                                className={styles.button}
                            >
                                <ButtonComponent
                                    apperance={"primary"}
                                    size={"large"}
                                    type={"button"}
                                >
                                    <div className={styles.buttonBox}>
                                        <Phone className={styles.icon} />
                                        <Htag tag={"link"}>
                                            +7(989)190-27-19
                                        </Htag>
                                    </div>
                                </ButtonComponent>
                            </Link>
                            {/* Кнопка для открытия модального окна "Написать нам" */}
                            <ModalWrapper
                                title={"Написать нам"}
                                apperance={"primary"}
                                typeLink={"link"}
                            />
                        </div>
                    </div>
                    {/* Блок с изображением */}
                    <div className={styles.rightBlock}>
                        <Image
                            src={
                                place === "AI"
                                    ? "/ai_pic/sec_10_pic.png"
                                    : "/elements/orderPars.svg"
                            }
                            alt="img"
                            width={534}
                            height={356}
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
