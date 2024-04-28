import {Loader} from "@/components/loader/loader";

export default function Loading() {
    return <div style={{width: '100vw', height: '100vh', position: 'relative', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div >
            <Loader/>
        </div>
    </div>
}