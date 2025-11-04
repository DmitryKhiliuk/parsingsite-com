import React from 'react'
import styles from './autoTable.module.sass'
import {Htag} from "@/components/Htag"
import Image from "next/image"

interface AutoTablePropsType {
    data: any
}

export const AutoTable = ({data} : AutoTablePropsType) => {

    return (
        <>
            <div className={styles.main}>

                <div className={styles.title}>
                    <div className={styles.euro}>
                        <div className={styles.euroLabel}>Евро классификация</div>
                        <div className={styles.euroValue}>{data.class}</div>
                    </div>
                    <div className={styles.carsName}><Htag tag={'h3cards'}>{data.title}</Htag></div>
                </div>
                <div className={styles.cars}>
                    {Object.values(data.models).map((model: any) => {
                        return <div key={model.name} className={styles.carsItems}>
                            <Image
                                src={model.image}
                                width={200}
                                height={120}
                                alt="about"
                                className={styles.img}
                                quality={100}
                            />
                            <div>{model.name}</div>
                        </div>
                    })}
                </div>
            </div>
        </>

    );
};
