import * as React from "react";
import styles from './header.module.sass'
import {HeaderTop} from "@/app/_header/headerTop";
import {HeaderMain} from "@/app/_header/headerMain";


const Header = () => {


    return (
        <header className={styles.header}>
            <div className={styles.top}><HeaderTop/></div>
            <div className={styles.main}><HeaderMain/></div>
        </header>
    );
};

export default Header;