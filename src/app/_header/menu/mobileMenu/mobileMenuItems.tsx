import React from 'react';
import styles from './mobileItems.module.sass'
import {Htag} from "@/components/Htag";
import cn from "classnames";
import {Accordion, AccordionTab} from "primereact/accordion";
import {dropDownLinks, links} from "@/const/menuItems";
import Link from "next/link";
import {usePathname} from "next/navigation";


interface MobileMenuItemsPropsType {
    callBack: (value: boolean) => void
}


export const MobileMenuItems = ({callBack}:MobileMenuItemsPropsType) => {

    const pathname = usePathname()
    const onClickHandler = () => {
        callBack(false)
    }

    const serviceItems = dropDownLinks.map((el) => {
        return <li key={el.path} onClick={onClickHandler}>
            <Link href={el.path}>
                <Htag tag={'link'}>{el.name}</Htag>
            </Link>
        </li>
    })

    const items = links.map((el, index) => {
        return <li key={el.path}>
            {index !== 1 ?
                <div className={cn(styles.item, pathname===el.path&&styles.active)} onClick={onClickHandler}>
                    <Link href={el.path}>
                        <Htag tag={'link'}>{el.name}</Htag>
                    </Link>
                </div> :
                <div className={cn(styles.item, pathname===el.path&&styles.active)}>
                    <Accordion>
                        <AccordionTab header={<Htag tag={'link'}>Услуги</Htag>}>
                            <ol className={styles.subMenu}>
                                {serviceItems}
                            </ol>
                        </AccordionTab>
                    </Accordion>
                </div>
            }
        </li>
    })


    return (
        <ol>
            {items}
        </ol>

    );
};

