import React from 'react';
import styles from './sideTags.module.sass'
import {CATALOG} from "@/const/routes";
import {LinkComp} from "@/app/catalogProducts/_sidePanel/linkComp";

interface SideTagsPropsType {
    tags: any
}

export const SideTags = ({tags}:SideTagsPropsType) => {
    return (
        <nav className={styles.tagsList} id={'tags'}>
            {tags.map((el) => {
                return <div key={el.id} className={styles.tagsItem}>
                    <LinkComp type={'tags'} name={el.name} href={`${CATALOG}`} id={el.id}/>
                </div>
            })}
        </nav>
    );
};

