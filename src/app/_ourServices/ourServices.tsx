import React from 'react';
import styles from './ourServices.module.sass'
import {Htag} from "@/components/Htag";
import {ServiceCard} from "@/app/_ourServices/serviceCard";
import {MOBILE_NAME, MONITORING_NAME, PARSING_NAME, WEB_NAME} from "@/const/servicesNames";
import Link from "next/link";
import {MOBILE, MONIT, PARS, WEB} from "@/const/routes";

export const OurServices = () => {

    const services = [
    {name: PARSING_NAME.toUpperCase(), number: '01', img: 'service1.png', href: PARS},
    {name: MONITORING_NAME.toUpperCase(), number: '02', img: 'service2.png', href: MONIT},
    {name: WEB_NAME.toUpperCase(), number: '03', img: 'service3.png', href: WEB},
    {name: MOBILE_NAME.toUpperCase(), number: '04', img: 'service4.png', href: MOBILE}
]

    return (
        <section className={styles.main} id={'ourServices'}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <Htag tag={'h2'}>Наши услуги</Htag>
                </header>

                <nav className={styles.cards}>
                    {
                        services.map((el) => {
                            return <Link href={el.href} key={el.number} >
                                <ServiceCard
                                             name={el.name}
                                             number={el.number}
                                             img={el.img}
                                />
                            </Link>
                        })
                    }
                </nav>
            </div>
        </section>
    );
};

