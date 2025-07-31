import React from 'react';
import {MAIN, OLD_URL, URL, WP} from "@/const/routes";
import styles from './cases.module.sass'
import {BreadCrumbs} from "@/components/BreadCrumbs";
import {oauth} from "@/utils/oauth";
import {CaseCard} from "@/app/cases/_caseCard";
import {Htag} from "@/components/Htag";
import {CrumbsType} from "@/types/types";
import type {Metadata} from "next";
import {permanentRedirect} from "next/navigation";


const crumbs: CrumbsType[] = [
    {label: 'Главная', url: MAIN},
    {label: 'Кейсы', url: ''},
]



export const metadata: Metadata = {
  title: "Кейсы",
  description: "Наши успешные кейсы",
};

const Page = async () => {

    permanentRedirect(`/cases/categories/all`)

    /*const res = await getDataPageForCases()
    const data = Object.values(res[0].acf.cases)
    console.log(data)
    return (
        <div className={styles.main}>
            <div className={styles.container}>
                <div className={styles.crumbs}>
                    <div><BreadCrumbs data={crumbs}/></div>
                </div>
                <div className={styles.title}>
                    <Htag tag={'h2'}>Кейсы</Htag>
                </div>
                <div className={styles.caseItems}>
                    {data.map((el: any, index) => {
                        return <CaseCard key={index} data={el}/>
                    })}
                </div>

            </div>
        </div>
    );*/
};

export default Page;