

import { Button } from 'primereact/button';
import {Htag} from "@/components/Htag";
import {ButtonComponent} from "@/components/button/Button";
import {MainSection} from "@/app/_mainSection";
import {OurServices} from "@/app/_ourServices";
import {ServicesDetail} from "@/app/_servicesDetail";

export default function Home() {
    return (
        <>
            <MainSection/>
            <OurServices/>
            <ServicesDetail/>
        </>
    );
}
