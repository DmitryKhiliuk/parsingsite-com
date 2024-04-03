import {ProgressSpinner} from "primereact/progressspinner";

export default function Loading() {
    return <ProgressSpinner pt={{
        spinner: { style: { animationDuration: '1s' } },
        circle: { style: { stroke: '#60DC00', strokeWidth: 3, animation: 'infinite' } }
    }}/>
}