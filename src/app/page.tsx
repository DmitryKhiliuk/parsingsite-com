import {MainSection} from "@/app/_mainSection";
import {OurServices} from "@/app/_ourServices";
import {ServicesDetail} from "@/app/_servicesDetail";
import {AboutMain} from "@/app/_aboutMain";
import {Numbers} from "@/app/_numbers";
import {OrderParser} from "@/app/_orderParser";
import {ClientSpeaking} from "@/app/_clientSpeaking";
import {SectionsFaq} from "@/app/_sectionsFAQ";
import styles from './page.module.sass'
import {Background} from "@/components/background";




export default function Home() {
    return (
        <main>

            <MainSection/>
            <OurServices/>
            <ServicesDetail/>
            <AboutMain/>
            <Numbers version={'white'}/>
            <OrderParser/>
            <ClientSpeaking/>
            <SectionsFaq/>
        </main>
    );
}
