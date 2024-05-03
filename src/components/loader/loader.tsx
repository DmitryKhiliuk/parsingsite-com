import React from 'react';
import {ProgressSpinner} from "primereact/progressspinner";

export const Loader = () => {
    return (
        <ProgressSpinner style={{width: '100px', height: '100px'}} strokeWidth="4"  pt={{
            spinner: { style: { animationDuration: '.8s' } },
            circle: { style: { stroke: 'var(--green)', strokeWidth: 3, animation: 'none' } }
        }}
                         animationDuration=".5s"/>
    );
};

