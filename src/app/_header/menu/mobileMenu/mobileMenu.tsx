import React, {useState} from 'react';
import {Sidebar} from "primereact/sidebar";
import {BurgerButton} from "@/app/_header/burgerButton";
import styles from './mobileMenu.module.sass'
import {MobileMenuItems} from "@/app/_header/menu/mobileMenu/mobileMenuItems";
import Image from "next/image";
import Link from "next/link";


export const MobileMenu = () => {

    const [visible, setVisible] = useState(false)

    const burgerHandler = (value: boolean) => {
        setVisible(value)
    }

    return (
        <div className="card flex justify-content-center">
            <Sidebar visible={visible}
                     onHide={() => setVisible(false)}
                     baseZIndex={1}
                     blockScroll={true}
                     style={{width: 1024, padding: 0, borderWidth: 1, borderColor: 'rgba(36,36,36,.2)'}}>
                <nav className={styles.nav}>
                    <MobileMenuItems callBack={burgerHandler} />
                    <div className={styles.buttons}>
                        <Link href={"mailto:info@parsingsite.ru"} className={styles.button}>
                            <Image
                                src="/icons/mailMobile.svg"
                                width={30}
                                height={30}
                                alt="dropIcon"
                            />
                        </Link>
                        <Link href={'https://yandex.by/maps/-/CCUVB6FFhC'} className={styles.button}>
                            <Image
                                src="/icons/pointMobile.svg"
                                width={30}
                                height={30}
                                alt="dropIcon"
                            />
                        </Link>
                    </div>
                </nav>
            </Sidebar>
            <BurgerButton visible={visible} callBack={burgerHandler}/>
        </div>
    );
};

