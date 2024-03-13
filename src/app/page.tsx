import {MainSection} from "@/app/_mainSection";
import {OurServices} from "@/app/_ourServices";
import {ServicesDetail} from "@/app/_servicesDetail";
import {AboutMain} from "@/app/_aboutMain";
import {Numbers} from "@/app/_numbers";
import {OrderParser} from "@/app/_orderParser";




export default function Home() {
    return (
        <>
            <MainSection/>
            <OurServices/>
            <ServicesDetail/>
            <AboutMain/>
            <Numbers/>
            <OrderParser/>
        </>
    );
}
