import React from 'react';
import styles from './nineSection.module.sass';
import {Htag} from "@/components/Htag";
import { ClientSpeakAi } from '@/components/clientSpeakAi';

type PropsType = {
    dataSource: any
}

export const NineSection = ({dataSource}: PropsType) => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <div><Htag tag={'h3'}>{dataSource.title}</Htag></div>
                {Object.values(dataSource.clients).map((client: any, index: number) => <div key={index}>
                    <ClientSpeakAi text={client.text} name={client.name} link={client.link} img={client.img} rating={client.rating} date={client.date} />
                    </div>)}
            </div>
        </section>
    );
};

