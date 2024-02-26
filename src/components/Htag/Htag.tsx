import React, {ReactElement, ReactNode} from 'react';
import styles from './Htag.module.sass'

export interface HtagProps {
    tag: string
    children: ReactNode
}

export const Htag = ({ tag, children}: HtagProps):ReactElement | null => {
   switch (tag) {
       case 'h1':
           return <h1 className={styles.h1}>{children}</h1>
       case 'h2':
           return <h2 className={styles.h2}>{children}</h2>
       case "h3":
           return <h3 className={styles.h3}>{children}</h3>
       case "p":
           return <p className={styles.button}>{children}</p>
       default:
           return <></>
   }
};

