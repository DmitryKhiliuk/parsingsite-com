import React from 'react';
import styles from './dynamicTitle.module.sass'
import {Htag} from "@/components/Htag";

interface DynamicTitlePropsType {
    el: number
}

export const DynamicTitle = ({el}: DynamicTitlePropsType) => {

    const [scroll, setScroll] = React.useState(0);
    el === 0 && console.log(scroll)
    const handleScroll = () => {
        setScroll(window.scrollY)
    }

    React.useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    return (
        <div>
            <Htag tag={'h7'}>НАШИ УСЛУГИ</Htag>
        </div>
    );
};

