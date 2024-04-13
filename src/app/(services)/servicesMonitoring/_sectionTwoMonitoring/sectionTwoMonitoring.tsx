import React from 'react';
import styles from './sectionTwoMonitoring.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";

export const SectionTwoMonitoring = () => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.leftContent}>
                        <Image
                            src={'/services/monitoring/secondImage.svg'}
                            fill={true}
                            alt="monit"
                            className={styles.img}
                            quality={100}
                        />
                    </div>
                    <div className={styles.rightContent}>
                        <div className={styles.title}>
                            <Htag tag={'h2'}>Что такое мониторинг цен?</Htag>
                        </div>
                        <div className={styles.text}>
                            <p>
                                Мониторинг цен — это ключ к пониманию рыночной динамики,позволяющий предприятиям активно управлять своими ценами для обеспечения конкурентоспособности. Этот процесс включает в себя постоянное отслеживание ценовых стратегий конкурентов, что дает возможность адаптировать свои цены вреальном времени, предлагая покупателям наиболее привлекательные условия.
                            </p>
                            <br/>
                            <p>
                                Многочисленные исследования подтверждают: цена — это главный критерий для потребителя при выборе товара, как на российском, так и намеждународных рынках. Анализ рынка e-commerce за последние три года ясно демонстрирует: для большинства покупателей цена является определяющим фактором.
                            </p>
                            <br/>
                            <p>
                                В ответ на это, многие компании переходят к динамическому ценообразованию, акцентируя внимание на мониторинге цен конкурентов как наиважнейшем элементе своей стратегии. Это позволяет не только улучшить позиции своих товаров на рынке, но и значительно повысить продажи, реагируя на изменения спроса и предложения вовремя.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};