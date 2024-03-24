import React from 'react';
import styles from './ourServices.module.sass'
import {Htag} from "@/components/Htag";
import {ServiceCard} from "@/app/_ourServices/serviceCard";
import {MOBILE_NAME, MONITORING_NAME, PARSING_NAME, WEB_NAME} from "@/const/servicesNames";

export const OurServices = () => {

    const services = [
    {name: PARSING_NAME.toUpperCase(), number: '01', img: 'service1.png'},
    {name: MONITORING_NAME.toUpperCase(), number: '02', img: 'service2.png'},
    {name: WEB_NAME.toUpperCase(), number: '03', img: 'service3.png'},
    {name: MOBILE_NAME.toUpperCase(), number: '04', img: 'service4.png'}
]

    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <Htag tag={'h2'}>Наши услуги</Htag>
                </header>

                <nav className={styles.cards}>
                    {
                        services.map((el) => {
                            return <ServiceCard key={el.number}
                                                name={el.name}
                                                number={el.number}
                                                img={el.img}
                            />
                        })
                    }
                </nav>
            </div>
        </section>
    );
};

