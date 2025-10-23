import React from 'react';
import styles from './nineSection.module.sass';
import {Htag} from "@/components/Htag";
import { ClientSpeakAi } from '@/components/clientSpeakAi';
import {CarouselComponent} from "@/components/carouselComponent";

type PropsType = {
    dataSource: any
}

export const NineSection = ({dataSource}: PropsType) => {
    return (
        <section className={styles.main}>
            <div className={styles.container}>
                <CarouselComponent data={Object.values(dataSource.clients)} title={dataSource.title} comp={'clientAi'}/>
            </div>
        </section>
    );
};

