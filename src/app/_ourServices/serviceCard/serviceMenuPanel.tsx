import React, { useEffect, useState } from 'react';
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
    const [expanded, setExpanded] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setExpanded(true), 500);
        return () => clearTimeout(timer);
    }, []);
    return (
        <div
            className={cn(styles.panel, styles[side], { [styles.expanded]: expanded }, side === 'left' ? 'animate__animated animate__fadeInRight' : 'animate__animated animate__fadeInLeft')}
            onMouseEnter={onMouseEnter}
            onMouseLeave={!expanded ? onMouseLeave : () => {}}
            onClick={e => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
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
