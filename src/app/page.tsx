import {MainSection} from "@/app/_mainSection";
import {OurServices} from "@/app/_ourServices";
import {ServicesDetail} from "@/app/_servicesDetail";
import {AboutMain} from "@/app/_aboutMain";




export default function Home() {
    return (
        <>
            <MainSection/>
            <OurServices/>
            <ServicesDetail/>
            <AboutMain/>
        </>
    );
}
