import * as  React from 'react';
import styles from './headerTop.module.sass'
import Image from "next/image";
import {Htag} from "@/components/Htag";
import Phone from '../../../../public/icons/phoneIcon.svg'
import cn from "classnames";

export const HeaderTop = () => {

    const style = {
        stroke: '#279400'
    }


    return (
        <div className={styles.headerTop}>
            <div className={styles.container}>
                <div className={cn(styles.topItem, styles.oneItem)}>
                    <Image src="/icons/mailIcon.svg" width={24} height={24} alt="mapIcon"/>
                    <div className={styles.text}><Htag tag={'link'}>info@parsingsite.ru</Htag></div>
                </div>
                <div className={styles.topItem} id={'headTopItemTwo'}>
                    {/*<Image
                        src="/icons/phoneIcon.svg"
                        width={24}
                        height={24}
                        alt="phoneIcon"
                    />*/}
                    <Phone className={styles.img}/>
                    <div><Htag tag={'link'}>+7(989) 190-27-19</Htag></div>
                    <Image
                        src="/icons/dropWhiteIcon.svg"
                        width={24}
                        height={24}
                        alt="dropIcon"
                    />
                </div>
                <div className={cn(styles.topItem, styles.threeItem)} id={'headTopItemThree'}>
                    <Image
                        src="/icons/mapPointIcon.svg"
                        width={24}
                        height={24}
                        alt="mailIcon"
                    />
                    <div><Htag tag={'link'}>Россия, г. Москва, Ленинский пр-кт д 64/2 - 146</Htag></div>
                </div>


            </div>
        </div>
    );
};

