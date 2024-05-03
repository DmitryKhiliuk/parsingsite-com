import React from 'react';
import {ProgressSpinner} from "primereact/progressspinner";

export const Spinner = () => {
    return (
        <ProgressSpinner pt={{
            spinner: { style: { animationDuration: '1s' } },
            circle: { style: { stroke: '#60DC00', strokeWidth: 3, animation: 'infinite' } }
        }}/>
    );
};

