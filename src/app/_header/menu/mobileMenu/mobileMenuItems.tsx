import React from 'react';
import styles from './mobileItems.module.sass'
import {Htag} from "@/components/Htag";
import cn from "classnames";
import {Accordion, AccordionTab} from "primereact/accordion";
import {dropDownLinks, links, privateLinks} from "@/data/menuItems";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {getCookie} from "cookies-next";


interface MobileMenuItemsPropsType {
    callBack: (value: boolean) => void
}


export const MobileMenuItems = ({callBack}:MobileMenuItemsPropsType) => {

    const pathname = usePathname()
    const token = getCookie('pstoken')

    const onClickHandler = () => {
        callBack(false)
    }

    const getSecondLinks = (data) => {
        const result = data.map((el) => {
            return <li key={el.path} onClick={onClickHandler}>
                <Link href={el.path}>
                    <Htag tag={'link'}>{el.name}</Htag>
                </Link>
            </li>
        })
        return result
    }

    const serviceItems = getSecondLinks(dropDownLinks)
    const privateItems = getSecondLinks(privateLinks)



    const items = links.map((el, index) => {
        return <li key={el.path}>
            {(index !== 1 && index !== links.length - 1) ?
                <div className={cn(styles.item, pathname===el.path&&styles.active)} onClick={onClickHandler}>
                    <Link href={el.path}>
                        <Htag tag={'link'}>{el.name}</Htag>
                    </Link>
                </div> :
                <div className={cn(styles.item, pathname===el.path&&styles.active)}>
                    <Accordion>
                        <AccordionTab disabled={index===1?false:!token} header={<Htag tag={'link'}>{index===1?'Услуги':'Клиентам'}</Htag>}>
                            <ol className={styles.subMenu}>
                                {index===1?serviceItems:privateItems}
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

