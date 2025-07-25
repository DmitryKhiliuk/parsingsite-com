import styles from './serviceMenu.module.sass'
import cn from "classnames";
import {Dropdown} from "primereact/dropdown";
import React from "react";

export const ServiceMenu = ({navData, active, setActive}: any) => {
    const navRef = React.useRef<HTMLDivElement>(null);
    const [indicator, setIndicator] = React.useState({ left: 0, width: 0 });

    React.useEffect(() => {
        if (!navRef.current) return;
        const items = navRef.current.querySelectorAll(`.${styles.item}`);
        const activeIndex = navData.findIndex((item: any) => item.code === active);
        const activeEl = items[activeIndex] as HTMLElement;
        if (activeEl && navRef.current) {
            const navRect = navRef.current.getBoundingClientRect();
            const itemRect = activeEl.getBoundingClientRect();
            setIndicator({
                left: itemRect.left - navRect.left,
                width: itemRect.width
            });
        }
    }, [active, navData.length]);

    return (
        <>
            <nav
                className={styles.nav}
                ref={navRef}
                style={{ position: 'relative' }}
            >
                <div
                    className={styles.indicator}
                    style={{
                        left: indicator.left,
                        width: indicator.width,
                        transition: 'left 0.3s cubic-bezier(0.4,0,0.2,1), width 0.3s cubic-bezier(0.4,0,0.2,1)'
                    }}
                />
                {navData.map((item: any) =>
                    <div
                        onClick={() => setActive(item.code)}
                        className={cn(styles.item, active === item.code && styles.active)}
                        key={item.name}
                    >
                        {item.name}
                    </div>
                )}
            </nav>
            <div className={styles.dropdown}>
                <Dropdown
                    id="task"
                    value={navData.find((item: any) => item.code === active)}
                    options={navData}
                    optionLabel="name"
                    onChange={e => setActive(e.value.code)}
                    className={styles.input}
                />
            </div>
        </>
    );
};
