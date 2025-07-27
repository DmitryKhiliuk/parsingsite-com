import React from 'react';
import styles from './sevenSection.module.sass'

export const SevenSection = () => {
    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Ключ к успеху наших клиентов — <br/>
                    уникальная команда <span>Parsing Site</span>
                </h2>

                <div className={styles.cards}>
                    <div className={`${styles.card} ${styles.cardGreen} ${styles.rotateLeftStrong}`}>
                        <div className={styles.icon}>
                            <img src="/icons/head.svg" alt="Опыт"/>
                        </div>
                        <h3>Доказанный опыт</h3>
                        <p>
                            Свыше 4 лет в разработке ИИ-решений и машинного обучения. Наши
                            технологии используются во многих передовых компаниях.
                        </p>
                    </div>

                    <div className={`${styles.card} ${styles.cardBlack} ${styles.rotateRightStrong}`}>
                        <div className={styles.icon}>
                            <img src="/icons/stars.svg" alt="Экспертность"/>
                        </div>
                        <h3>Экспертный уровень</h3>
                        <p>
                            Каждый член команды — профи в анализе данных, обработке текстов
                            (NLP), CV и разработке AI-решений.
                        </p>
                    </div>

                    <div className={`${styles.card} ${styles.cardWhite} ${styles.rotateLeftLight}`}>
                        <div className={styles.icon}>
                            <img src="/icons/chart.svg" alt="Вклад"/>
                        </div>
                        <h3>Измеримый вклад</h3>
                        <p>
                            Мы не просто создаем ИИ — мы решаем критически важные задачи.
                        </p>
                    </div>

                    <div className={`${styles.card} ${styles.cardBlue} ${styles.rotateRightLight}`}>
                        <div className={styles.icon}>
                            <img src="/icons/document.svg" alt="Экспертиза"/>
                        </div>
                        <h3>Признанная экспертиза</h3>
                        <p>
                            Наши специалисты — не просто практики, но и авторы научных работ,
                            представленных в международных базах данных. Их разработки
                            становятся частью академического дискурса.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};




