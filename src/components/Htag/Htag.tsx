import React, {ReactElement, ReactNode} from 'react';
import styles from './Htag.module.sass'

export interface HtagProps {
    tag: string
    children: ReactNode
}

export const Htag = ({ tag, children}: HtagProps):ReactElement | null => {
   switch (tag) {
       case 'h1title':
           return <h1 className={styles.h1title}>{children}</h1>
       case 'h1':
           return <h1 className={styles.h2}>{children}</h1>
       case 'h1catalog':
           return <h1 className={styles.h4}>{children}</h1>
       case 'h2':
           return <h2 className={styles.h2}>{children}</h2>
       case 'h2cards':
           return <h2 className={styles.h5}>{children}</h2>
       case "h3":
           return <h3 className={styles.h3}>{children}</h3>
       case "h3cards":
           return <h3 className={styles.h7}>{children}</h3>
       case "h3accord":
           return <h3 className={styles.h6}>{children}</h3>
       case "h4":
           return <h4 className={styles.h4}>{children}</h4>
       case "h4accord":
           return <h4 className={styles.h7}>{children}</h4>
       case "h5":
           return <h5 className={styles.h5}>{children}</h5>
       case "h6":
           return <h6 className={styles.h6}>{children}</h6>
       case "h7":
           return <h6 className={styles.h7}>{children}</h6>
       case "link":
           return <p className={styles.link}>{children}</p>
       case "breadcrumbs":
           return <p className={styles.breadcrumbs}>{children}</p>
       default:
           return <></>
   }
};

