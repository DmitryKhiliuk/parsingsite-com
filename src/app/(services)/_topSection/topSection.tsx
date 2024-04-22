import React, {ReactElement} from 'react';
import styles from './topSection.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button";
import {MAIN} from "@/const/routes";
import {ModalWrapper} from "@/components/modalWrapper";

interface TopSectionPropsType {
    data: {
        page: string
        title: string
        text: string
    }
    image: ReactElement
}

export const TopSection = ({data, image}:TopSectionPropsType) => {

    const crumbs: CrumbsType[] = [
        {label: 'Главная', url: MAIN},
        {label: data.page, url: ''},
    ]

    return (
        <section className={styles.topSection}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <BreadCrumbs data={crumbs}/>
                </div>
                <div className={styles.topContent}>
                    <div className={styles.leftContent}>
                        <div className={styles.topText}>
                            <div className={styles.topTitle}>
                                <Htag tag={'h1'}>{data.title}</Htag>
                            </div>
                            <div className={styles.topDesc}>
                                {data.text}
                            </div>
                        </div>
                        <div className={styles.topButton}>
                            <ModalWrapper title={'Оставить заявку'}/>
                            {/*<ButtonComponent apperance={'secondary'} type={'submit'} size={'large'}>
                                <Htag tag={'link'}>Оставить заявку</Htag>
                            </ButtonComponent>*/}
                        </div>
                    </div>
                    {image}
                </div>
            </div>

        </section>
    );
};

