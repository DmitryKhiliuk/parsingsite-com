import styles from './serviceMenu.module.sass'
import cn from "classnames";
import {Dropdown} from "primereact/dropdown";
import React from "react";

export const ServiceMenu = ({navData, active, setActive}: any) => {
    const activeIndex = navData.findIndex(item => item.code === active) + 1;
    return (
        <>
            <nav
                className={styles.nav}
                data-active-index={activeIndex}
            >
                {navData.map((item: any, index) =>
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
                    value={navData.find(item => item.code === active)}
                    options={navData}
                    optionLabel="name"
                    onChange={e => setActive(e.value.code)}
                    className={styles.input}
                />
            </div>
        </>
    );
};

