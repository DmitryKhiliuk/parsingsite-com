import {ProgressSpinner} from "primereact/progressspinner";
import {Loader} from "@/components/loader/loader";

export default function Loading() {

    return (
        <div style={{width: '100%', height: '100vh', borderColor: '#000000', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
           <Loader/>
        </div>
    )
}