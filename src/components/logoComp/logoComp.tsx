import React from 'react';
import {Logo} from "@/app/_header/logo";



export const LogoComp = () => {

    const [scroll, setScroll] = React.useState(0);
    const handleScroll = () => {
        setScroll(window.scrollY)
    }

    const handleUpButton = () => {
        window.scrollTo(0, 0)
    }

    React.useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [])

    return (
        <div >
            <Logo size={scroll > 70 ? 'small':'large'}/>
        </div>
    );
};