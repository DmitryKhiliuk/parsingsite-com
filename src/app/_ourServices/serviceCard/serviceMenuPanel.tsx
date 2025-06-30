import React from 'react';
import styles from './serviceMenuPanel.module.sass'
import 'animate.css'
import cn from "classnames";

interface ServiceMenuPanelProps {
    links: { label: string; href: string }[];
    side: 'left' | 'right';
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

export const ServiceMenuPanel = ({links, side, onMouseEnter, onMouseLeave}: ServiceMenuPanelProps) => {
    return (
        <div
            className={cn(styles.panel + ' ' + styles[side], 'animate__animated animate__bounceInLeft')}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <ul>
                {links.map((link) => (
                    <li key={link.href}>
                        <a href={link.href}>{link.label}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

