import React from 'react';
import styles from './sideTags.module.sass'
import {LinkComp} from "@/app/catalog/sidePanel/linkComp";
import {CATALOG} from "@/const/routes";

interface SideTagsPropsType {
    tags: any
}

export const SideTags = ({tags}:SideTagsPropsType) => {
    return (
        <nav className={styles.tagsList} id={'tags'}>
            {tags.map((el) => {
                return <div key={el.id} className={styles.tagsItem}>
                    <LinkComp name={el.name} href={`${CATALOG}/tags/${el.id}`}/>
                </div>
            })}
        </nav>
    );
};

